<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Transaction;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class TransactionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $incomeCategories = Category::where('type', 'income')->get();
        $expensesCategories = Category::where('type', 'expenses')->get();

        Transaction::factory()->count(100)->create([
            'category_id' => function () use ($incomeCategories) {
                return $incomeCategories->random()->id;
            }
        ]);
        Transaction::factory()->count(70)->create([
            'category_id' => function() use ($expensesCategories) {
                return $expensesCategories->random()->id;
            }
        ]);
    }
}
