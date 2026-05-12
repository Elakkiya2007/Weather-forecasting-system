package com.pastelweather;

import java.util.List;
import java.util.Arrays;

public class Tips {
    private List<String> tips = Arrays.asList(
        "Dress in layers to adapt to changing temperatures.",
        "Keep electronics protected in waterproof cases during rain.",
        "Check wind advisories before traveling.",
        "Use sunscreen even on cloudy days to protect against UV."
    );

    public List<String> all(){return tips;}
}
