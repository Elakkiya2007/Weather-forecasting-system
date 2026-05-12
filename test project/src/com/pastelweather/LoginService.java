package com.pastelweather;

import java.util.HashMap;
import java.util.Map;

public class LoginService {
    private Map<String, String> users = new HashMap<>();

    public LoginService(){
        // demo users — in a real app use secure storage and hashing
        users.put("user", "pass");
        users.put("alice", "alice123");
    }

    public boolean authenticate(String username, String password){
        if(username==null || password==null) return false;
        String stored = users.get(username);
        return stored != null && stored.equals(password);
    }

    public void logout(String username){
        // demo: clear session or log event — here we simply print
        System.out.println("User logged out: " + username);
    }
}
