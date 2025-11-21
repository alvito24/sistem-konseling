<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CounselingSchedule extends Model
{
    use HasFactory;

    protected $fillable = [
        'teacher_id',
        'day',
        'start_time',
        'end_time',
        'room',
        'is_available',
    ];

    /**
     * Get the teacher that owns the counseling schedule.
     */
    public function teacher()
    {
        return $this->belongsTo(Teacher::class);
    }
}
