<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\StudentController;
use App\Http\Controllers\TeacherController;
use App\Http\Controllers\CounselingRequestController;
use App\Http\Controllers\FileUploadController;
use App\Http\Controllers\DashboardController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// Authentication routes
Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');

// Protected routes
Route::middleware(['auth:sanctum', 'role:admin,guru,siswa'])->group(function () {
    // Students
    Route::apiResource('students', StudentController::class);

    // Teachers
    Route::apiResource('teachers', TeacherController::class);

    // Counseling Requests
    Route::apiResource('counseling-requests', CounselingRequestController::class);

    // File upload
    Route::post('/upload', [FileUploadController::class, 'upload']);

    // Dashboard
    Route::get('/dashboard/stats', [DashboardController::class, 'stats']);
});
