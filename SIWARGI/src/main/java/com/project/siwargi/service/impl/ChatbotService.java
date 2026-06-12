package com.project.siwargi.service.impl;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Service
public class ChatbotService {

    @Value("${mistral.api.url}")
    private String mistralApiUrl;

    @Value("${mistral.api.key}")
    private String mistralApiKey;

    @SuppressWarnings("unchecked")
    public String tanyaChatbot(String pesanWarga) {
        RestTemplate restTemplate = new RestTemplate();

        // 1. Siapkan Header (Token Keamanan)
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(mistralApiKey);

        // 2. Siapkan Format Pesan Sesuai Aturan Mistral
        Map<String, Object> body = new HashMap<>();
        body.put("model", "open-mistral-7b"); // Model AI yang ringan dan cepat
        
        List<Map<String, String>> messages = new ArrayList<>();
        Map<String, String> userMessage = new HashMap<>();
        userMessage.put("role", "user");
        userMessage.put("content", pesanWarga);
        messages.add(userMessage);
        
        body.put("messages", messages);

        HttpEntity<Map<String, Object>> requestEntity = new HttpEntity<>(body, headers);

        try {
            // 3. Tembak ke Server Mistral
            ResponseEntity<Map<String, Object>> response = restTemplate.postForEntity(mistralApiUrl, requestEntity, (Class<Map<String, Object>>)(Class<?>) Map.class);
            
            // 4. Ekstrak Jawaban dari JSON yang berbelit-belit
            Map<String, Object> responseBody = response.getBody();
            List<Map<String, Object>> choices = (List<Map<String, Object>>) responseBody.get("choices");
            Map<String, Object> message = (Map<String, Object>) choices.get(0).get("message");
            
            return message.get("content").toString();
            
        } catch (Exception e) {
            return "Maaf, sistem AI sedang gangguan: " + e.getMessage();
        }
    }
}