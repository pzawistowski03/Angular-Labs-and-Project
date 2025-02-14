package com.playtogether.backend;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest(properties = {
		// test-only key, not used anywhere else
		"application.security.jwt.secret-key=dGVzdC1vbmx5LWp3dC1rZXktZm9yLXVuaXQtdGVzdHMtMDEyMzQ1Njc4OQ=="
})
class PlayTogetherApplicationTests {

	@Test
	void contextLoads() {
	}

}
