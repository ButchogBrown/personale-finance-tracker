<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Category::insert([
            [
                'user_id' => 1,
                'name' => 'Food',
                'type' => 'expenses',
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'user_id' => 1,
                'name' => 'Transportation',
                'type' => 'expenses',
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'user_id' => 1,
                'name' => 'Sidelines Jobs',
                'type' => 'income',
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'user_id' => 1,
                'name' => 'Salary',
                'type' => 'income',
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'user_id' => 1,
                'name' => 'Utilities',
                'type' => 'expenses',
                'created_at' => now(),
                'updated_at' => now()
            ],
        ]);
    }
}
