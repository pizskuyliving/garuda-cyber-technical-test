<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdatePostRequest extends FormRequest
{
    /**
     * Cek hak akses SEBELUM validasi: bukan pemilik langsung 403,
     * tidak perlu repot memvalidasi datanya dulu.
     * can('update', $post) akan memanggil PostPolicy::update().
     */
    public function authorize(): bool
    {
        return $this->user()->can('update', $this->route('post'));
    }

    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'content' => ['required', 'string'],
        ];
    }
}
