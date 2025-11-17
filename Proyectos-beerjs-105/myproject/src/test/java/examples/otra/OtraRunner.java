package examples.otra;

import com.intuit.karate.junit5.Karate;

class OtraRunner {
    
    @Karate.Test
    Karate testOtra() {
        return Karate.run("otra").relativeTo(getClass());
    }    

}
