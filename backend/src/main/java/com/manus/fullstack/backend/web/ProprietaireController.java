package com.manus.fullstack.backend.web;

import com.manus.fullstack.backend.domain.Proprietaire;
import com.manus.fullstack.backend.repository.ProprietaireRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*") // ⚠️ adapte si tu es en Docker
@RequestMapping("/api/proprietaires")
public class ProprietaireController {

    @Autowired
    private ProprietaireRepository proprietaireRepository; // ✅ corrigé

    // Récupérer tous les propriétaires
    @GetMapping
    public List<Proprietaire> getAllProprietaires() {
        return proprietaireRepository.findAll();
    }
}
