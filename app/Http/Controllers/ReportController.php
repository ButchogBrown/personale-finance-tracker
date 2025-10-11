<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use Carbon\Month;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

use function Pest\Laravel\get;

class ReportController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function getTotal($type) {

        $startOfYear = now()->startOfYear();
        $endOfYear = now()->endOfYear();

        return Transaction::with('category')
            ->where('user_id', Auth::id())
            ->whereBetween('created_at', [$startOfYear, $endOfYear])
            ->whereHas('category', function($query)use ($type) {
                $query->where('type', $type);
            })->sum('amount');
    }
    public function getSumPerMonth($type) {

        $transaction = Transaction::with('category')
            ->selectRaw('YEAR(created_at) as year, month(created_at) as month, sum(amount) as total')
            ->where('user_id', Auth::id())
            ->whereBetween('created_at', [now()->subYear(2)->startOfMonth(), now()->endOfYear()])
            ->whereHas('category', function($query) use ($type) {
                $query->where('type', $type);
            })->groupBy('year', 'month')
            ->orderBy('year')
            ->orderBy('month')
            ->get();

        return $this->getAvg($transaction);
    }
    public function getAvg($transaction) {

        if ($transaction->count() > 0) return $transaction->sum('total') / $transaction->count();
        return 0;
    }

    public function getIncomeExpensesForCurrentYear() {
        return DB::table('transactions as t')
                ->join('categories as c', 't.category_id', '=', 'c.id')
                ->selectRaw("
                    MONTHNAME(t.created_at) AS name,
                    MONTH(t.created_at) AS month_number,
                    SUM(CASE WHEN c.type = 'income' THEN t.amount ELSE 0 END) AS income,
                    SUM(CASE WHEN c.type = 'expenses' THEN t.amount ELSE 0 END) AS expenses
                ")
                ->where('t.user_id', Auth::id())
                ->whereBetween('t.created_at', [now()->startOfYear(), now()->endOfYear()])
                ->groupBy(DB::raw('MONTHNAME(t.created_at), MONTH(t.created_at)'))
                ->orderBy('month_number')
                ->get();
    }
    public function getIncomeExpensesAllYear() {
        return DB::table('transactions as t')
                ->join('categories as c', 't.category_id', '=', 'c.id')
                ->selectRaw("
                    YEAR(t.created_at) AS name,
                    SUM(CASE WHEN LOWER(c.type) = 'income' THEN t.amount ELSE 0 END) AS income,
                    SUM(CASE WHEN LOWER(c.type) = 'expenses' THEN t.amount ELSE 0 END) AS expenses
                ")
                ->groupBy(DB::raw('YEAR(t.created_at)'))
                ->orderBy('name')
                ->get();

    }
    public function getAll($type) {
        Transaction::with('category')
                ->whereHas('category', function($query) use ($type){
                    $query->where('type', $type);
                })
                ->sum('amount');
    }
    public function getAllMonths() {
        return DB::table(DB::raw('(
                SELECT DISTINCT YEAR(created_at) AS year, MONTH(created_at) AS month
                FROM transactions
            ) as unique_months'))
            ->count();
    }

    public function index()
    {
        $transaction['totalIncome'] = number_format($this->getTotal('income'), 2);
        $transaction['totalExpenses'] = number_format($this->getTotal('expenses'), 2);
        $transaction['year'] = now()->year;

        $transaction['avgIncome'] = number_format($this->getSumPerMonth('income'), 2);
        $transaction['avgExpenses'] = number_format($this->getSumPerMonth('expenses'), 2);

        $monthlyData = $this->getIncomeExpensesForCurrentYear();
        $yearlyData = $this->getIncomeExpensesAllYear();

        $totalIncome = $this->getTotal('income');
        $totalExpenses = $this->getTotal('expenses');
        $totalSaving = $totalIncome - $totalExpenses;

        $savingReport['totalSaving'] = number_format($totalSaving, 2);
        $savingReport['savingPercentage'] = $totalIncome ? round(($totalSaving / $totalIncome) * 100 , 2) : 0;
        $savingReport['avgMonthlySaving'] = round($totalSaving / $this->getAllMonths(), 2);
        return Inertia::render('Report/Index', compact('transaction', 'monthlyData', 'yearlyData', 'savingReport'));
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
