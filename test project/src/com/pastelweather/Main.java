package com.pastelweather;

public class Main {
    public static void main(String[] args){
        LoginService auth = new LoginService();
        System.out.println("Demo Pastel Weather backend demo");

        String u = "user"; String p = "pass";
        System.out.println("Authenticating user='"+u+"'...");
        boolean ok = auth.authenticate(u,p);
        System.out.println("Authenticated: " + ok);

        Weather w = new Weather("Hometown", 22, "Sunny");
        System.out.println("Sample weather: " + w);

        Tips tips = new Tips();
        System.out.println("Tips sample:");
        tips.all().forEach(t -> System.out.println(" - " + t));

        auth.logout(u);
        System.out.println("Logout complete.");
    }
}
