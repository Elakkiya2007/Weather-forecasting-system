package com.pastelweather;

public class Weather {
    private String location;
    private int currentTempC;
    private String condition;

    public Weather(String location, int currentTempC, String condition){
        this.location = location;
        this.currentTempC = currentTempC;
        this.condition = condition;
    }

    public String getLocation(){return location;}
    public int getCurrentTempC(){return currentTempC;}
    public String getCondition(){return condition;}

    @Override
    public String toString(){
        return String.format("%s — %d°C — %s", location, currentTempC, condition);
    }
}
