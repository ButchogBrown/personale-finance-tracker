<?php

namespace Database\Factories;

use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Transaction>
 */
class TransactionFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => 1,
            // 'category_id' => Category::inRandomOrder()->first()->id,
            'amount' => $this->faker->randomFloat(2,10, 500),
            'description' => $this->faker->text(20),
            'created_at' => $this->faker->dateTimeBetween('2015-01-01', '2025-12-31')
        ];
    }
}
