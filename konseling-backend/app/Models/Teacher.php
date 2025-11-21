<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Teacher extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'nik_nip',
        'nama',
        'password',
        'no_telp',
        'jabatan',
        'foto_url',
    ];

    protected $hidden = [
        'password',
    ];

    /**
     * Get the user that owns the teacher.
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the counseling requests for the teacher.
     */
    public function counselingRequests()
    {
        return $this->hasMany(CounselingRequest::class);
    }
}
