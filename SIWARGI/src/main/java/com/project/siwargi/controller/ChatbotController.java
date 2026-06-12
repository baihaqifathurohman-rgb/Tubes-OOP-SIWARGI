package com.project.siwargi.controller;

import com.project.siwargi.service.impl.ChatbotService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/chatbot")
@CrossOrigin(origins = "*") // Sangat penting agar tidak diblokir oleh web React
public class ChatbotController {

    @Autowired
    private ChatbotService chatbotService;

    @PostMapping("/tanya")
    public ResponseEntity<Map<String, String>> tanyaBot(@RequestBody Map<String, String> request) {
        String pesan = request.get("pesan");
        
        // Memanggil service AI yang baru saja kamu buat
        String jawaban = chatbotService.tanyaChatbot(pesan);
        
        // Membungkus jawaban dalam format JSON
        Map<String, String> response = new HashMap<>();
        response.put("jawaban", jawaban);
        
        return ResponseEntity.ok(response);
    }
}