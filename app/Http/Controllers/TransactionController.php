<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Transaction;
use Faker\Provider\ar_EG\Internet;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class TransactionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $transaction = Transaction::with('category')
        ->where('user_id', Auth::user()->id)
        ->latest('created_at')
        ->paginate(7);
        $category  = Category::where('user_id', Auth::user()->id)->get();
        return Inertia::render('Transaction/Index', compact('transaction', 'category'));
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
        $validatedData = $request->validate([
            'category_id' => 'required|numeric',
            'created_at' => 'required|date',
            'amount' => 'required|numeric',
            'description' => 'required|string'
        ]);
        $validatedData['user_id'] = Auth::id();
        Transaction::create($validatedData);
        return redirect()->route('transaction.index')->with('message', 'Successfully created a transaction');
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
    public function edit(Transaction $transaction)
    {



    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Transaction $transaction)
    {
        $validatedData = $request->validate([
            'category_id' => 'required|numeric',
            'created_at' => 'required|date',
            'amount' => 'required|numeric',
            'description' => 'required|string'
        ]);
        $transaction->update($validatedData);
        return redirect()->route('transaction.index')->with('message', 'Successfully Updated Transaction');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Transaction $transaction)
    {
        $transaction->delete();
        return redirect()->route('transaction.index')->with('message', 'The transaction was successfully removed.');
    }
    public function categoryFilter(Request $request) {
        $filters = $request->input('filter');

        $category_id = $filters['category_id'] ?? null;
        $start_date = $filters['start_date'] ?? null ;
        $end_date = $filters['end_date'] ?? null;

        $transaction = Transaction::query();
        $transaction->with('category');
        if ($category_id !==null && $category_id !== 0) {
            $transaction->where('category_id', $category_id);
        }
        if($start_date !== null) $transaction->where('created_at', '>=', $start_date);
        if($end_date !== null) $transaction->where('created_at', '<=', $end_date);




        $transaction = $transaction->orderBy('created_at', 'desc')->paginate(8)->appends($request->query());

        $category  = Category::where('user_id', Auth::user()->id)->get();
        return Inertia::render('Transaction/Index', compact('transaction', 'category', 'filters'));

        // if ($id == 0) {
        //     return redirect()->route('transaction.index');
        // }
        // $transaction = Transaction::where('category_id', $id)->with('category')->paginate(8);
        // $category = Category::where('user_id', Auth::user()->id)->get();
        // return Inertia::render('Transaction/Index', compact('transaction', 'category'));
    }
}
