<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

use function Pest\Laravel\get;

class UserController extends Controller
{
    public function getTotalByType($type) {

        return Transaction::whereHas('category', function($query) use ($type) {
                    $query->where('type', $type);
                })
                ->where('transactions.user_id', Auth::id())
                ->whereMonth('created_at',now()->month)
                ->whereYear('created_at', now()->year)
                ->sum('amount');
    }
    public function getCategoryPercentage() {
        return Transaction::join('categories', 'transactions.category_id', '=', 'categories.id')
                ->select('category_id', 'categories.name as category_name', DB::raw('COUNT(*) as total'))
                ->where('categories.user_id', Auth::user()->id)
                ->where('categories.type', 'expenses')
                ->whereMonth('transactions.created_at', now()->month)
                ->whereYear('transactions.created_at', now()->year)
                ->groupBy('category_id', 'categories.name')
                ->get();
    }
    public function dashboard() {
        $datas = [
            'income' => number_format($this->getTotalByType('income'), 2),
            'expenses' => number_format( $this->getTotalByType('expenses'), 2),
            'balance' => number_format( $this->getTotalByType('income') - $this->getTotalByType('expenses'), 2),
            'category' => []

        ];
        $categorPercentage = $this->getCategoryPercentage();
        $totalTransacntion = $categorPercentage->sum('total');

        foreach($categorPercentage as $data) {
            $datas['category'][] = (object) [
                'name' => $data->category_name,
                'id'=> $data->category_id,
                'percentage' => round(($data->total / $totalTransacntion) * 100, 2)
            ];
        }
        $recenTransaction = Transaction::with('category')->where('user_id', Auth::user()->id)->latest('created_at')->limit(7)->get();
            // return Inertia::render('Dashboard');
        return Inertia::render('Note/Index', compact('datas', 'recenTransaction'));
    }

    public function logout(Request $request) {
        Auth::logout();
        $this->session()->invalidate();
        $this->session()->regenerateToken();
        return redirect('/login');

    }
}
