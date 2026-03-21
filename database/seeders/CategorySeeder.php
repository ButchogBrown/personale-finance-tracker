<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function createCategory($datas, $type) {
        foreach($datas as $data) {
            Category::create([
                'user_id'=> 1,
                'name' => $data,
                'type' => $type,
                'created_at' => now()

            ]);
        }
    }
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $incomeSources = [
            'Salary',
            'Freelance Project',
            'Bonus',
        ];
        $expenseCategories = [
            'Food',
            'Transportation',
            'Utilities',
            'Shopping',
            'Entertainment',
            'Health'
        ];

        $this->createCategory($incomeSources, 'income');
        $this->createCategory($expenseCategories, 'expenses');

    }
}
