<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function register(Request $request)
{
    $validator = Validator::make($request->all(), [
        "name" => "required",
        "email" => "required|email|unique:users",
        "password" => "required|same:confirmed_password",
    ]);

    if ($validator->fails()) {
        return response()->json(["errors" => $validator->errors()->all()], 422);
    }

    $user = User::create([
        "name" => $request->name,
        "email" => $request->email,
        "password" => Hash::make($request->password)
    ]);

    $input['name'] = $user->name;
    $input['email'] = $user->email;
    $input['token'] = $user->createToken("App")->plainTextToken;

    return response()->json($input, 201);
}

public function login(Request $request){
    if(!Auth::attempt($request->only("email", "password"))){
        return response()->json(["errors"=> ["Invalid Credentials"]]);
    }

    $user = Auth::user();

    $input['name'] = $user->name;
    $input['email'] = $user->email;
    $input['token'] = $user->createToken("App")->plainTextToken;

    return response()->json($input);
}

public function profile(Request $request){

    $validator = Validator::make($request->all(), [
        "name" => "required",
        "email" => "required|email",
    ]);

    if($validator->fails()){
        return response()->json(["errors" => $validator->errors()->all()], 422);
    }

    $user = Auth::user();
    $user->name = $request->name;
    $user->email = $request->email;

    if($request->password){
        $user->password = Hash::make($request->password);
    }
    $user->save();

    $input['name'] = $user->name;
    $input['email'] = $user->email;
    return response()->json($input);
}

}
