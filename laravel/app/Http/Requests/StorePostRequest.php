<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

/**
 * Form Request = class khusus validasi.
 * Controller jadi bersih: kalau data tidak valid, Laravel otomatis
 * membalas 422 sebelum kode controller dijalankan.
 */
class StorePostRequest extends FormRequest
{
    public function authorize(): bool
    {
        // Siapa saja yang sudah login boleh membuat post.
        // (Pengecekan login sudah dilakukan middleware auth:sanctum.)
        return true;
    }

    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'content' => ['required', 'string'],
        ];
    }
}
