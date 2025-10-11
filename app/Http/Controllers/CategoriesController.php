<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class CategoriesController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $category = Category::all()->where('user_id', Auth::id())->groupBy('type');
        
        $view = $category ? 'EmptyPage/Category' : 'Category/Index';
        return Inertia::render('Category/Index', compact('category'));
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
            'name' => ['required',
                Rule::unique('categories')->where(function ($query) use ($request) {
                    $query->where('user_id', Auth::id());
                })],
            'type' => 'required|string|in:income,expenses'
        ]);
        Category::create(array_merge($validatedData, [
            'user_id' => Auth::user()->id,
            'created_at' => now()
        ]));

        return redirect()->route('category.index')->with('message', 'Successfully created a form');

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
    public function update(Request $request,  Category $category)
    {
        $validatedData = $request->validate([
            'name' => 'required|unique:categories,name,' . $category->id,
            'type' => 'required|string|in:income,expenses'
        ]);
        $category->update(array_merge($validatedData, [
            'updated_at' => now()
        ]));

    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Category $category)
    {
        $category->delete();
    }
}
