<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Transaction;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Faker\Factory as Faker;

class TransactionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $user_id = 1;
        $faker = Faker::create('en_PH');
        $incomeCategories = [
            1 => ['Monthly Salary – October 2025', 'Full-time Developer Salary', 'Salary from ABC Corp', 'Weekly Salary (Oct 1–7)' ],
            2 => ['Website Design for Client A', 'Logo Design Commission', 'Landing Page Redesign', 'React Project Contract'],
            3 => ['Performance Bonus', '13th Month Pay', 'Referral Incentive'],
        ];

        $expenseCategories = [
            4 => ['Jollibee Lunch', 'Starbucks Coffee', 'Groceries at SM', 'Dinner at Max’s'],
            5 => ['Gas Refill', 'Bus Fare', 'Grab Ride', 'Car Maintenance'],
            6 => ['Electric Bill (Meralco)', 'Water Bill', 'Internet Bill (PLDT)', 'Mobile Load'],
            7 => ['Shopee Purchase', 'Lazada Order', 'Clothing', 'Headphones'],
            8 => ['Netflix Subscription', 'Cinema Ticket', 'Concert', 'Spotify Premium'],
            9 => ['Medicine Purchase', 'Clinic Visit', 'Gym Membership'],
        ];
        for ($i = 0; $i < 1000; $i++) {
            if ($i % 5 == 0) {
                $random = array_rand($incomeCategories);
                $description = $faker->randomElement($incomeCategories[$random]);
                Transaction::create([
                    'user_id' => $user_id,
                    'category_id' => $random,
                    'description' => $description,
                    'amount' => $faker->randomFloat(2, 10000, 30000),
                    'created_at' => $faker->dateTimeBetween('2015-01-01', now()),
                ]);
            } else {
                $random = array_rand($expenseCategories);
                $description = $faker->randomElement($expenseCategories[$random]);
                Transaction::create([
                    'user_id' => $user_id,
                    'category_id' => $random,
                    'description' => $description,
                    'amount' => $faker->randomFloat(2, 1, 5000),
                    'created_at' => $faker->dateTimeBetween('2015-01-01', now()),
                ]);
            }

        }

        // $incomeCategories = Category::where('type', 'income')->get();
        // $expensesCategories = Category::where('type', 'expenses')->get();

        // Transaction::factory()->count(100)->create([
        //     'category_id' => function () use ($incomeCategories) {
        //         return $incomeCategories->random()->id;
        //     }
        // ]);
        // Transaction::factory()->count(70)->create([
        //     'category_id' => function() use ($expensesCategories) {
        //         return $expensesCategories->random()->id;
        //     }
        // ]);
    }
}
