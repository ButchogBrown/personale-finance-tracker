<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Laravel\Socialite\Facades\Socialite;

class SocialLoginController extends Controller
{
    public function redirectGithub() {
        return Socialite::driver('github')->redirect();
    }

    public function handleGithubCallback() {
        $gitHubUser = Socialite::driver('github')->user();

        $user = User::where('email', $gitHubUser->getEmail())->first();
        if($user) {
            $user->update([
                'git_id' => $gitHubUser->getId()
            ]);
        } else {
            $user = User::create([
                'git_id' => $gitHubUser->getId(),
                'name' => $gitHubUser->getName(),
                'email' => $gitHubUser->getEmail(),
                'password' => bcrypt(Str::random(16))
            ]);
        }

        Auth::login($user, true);
        return redirect()->route('dashboard');
    }
}
