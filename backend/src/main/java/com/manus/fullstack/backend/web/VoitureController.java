package com.manus.fullstack.backend.web;

import com.manus.fullstack.backend.domain.Voiture;
import com.manus.fullstack.backend.repository.VoitureRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/voitures")
@CrossOrigin(origins = "*") // Permet l'accès depuis le frontend React
@Tag(name = "Voitures", description = "API CRUD pour la gestion des voitures")
public class VoitureController {

    private final VoitureRepository voitureRepository;

    public VoitureController(VoitureRepository voitureRepository) {
        this.voitureRepository = voitureRepository;
    }

    @GetMapping
    @Operation(summary = "Récupérer toutes les voitures")
    public List<Voiture> getVoitures() {
        return voitureRepository.findAll();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Récupérer une voiture par ID")
    public ResponseEntity<Voiture> getVoitureById(@PathVariable Long id) {
        Optional<Voiture> voiture = voitureRepository.findById(id);
        return voiture.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    @Operation(summary = "Ajouter une nouvelle voiture")
    public ResponseEntity<Voiture> addVoiture(@RequestBody Voiture voiture) {
        Voiture savedVoiture = voitureRepository.save(voiture);
        return new ResponseEntity<>(savedVoiture, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Mettre à jour une voiture existante")
    public ResponseEntity<Voiture> updateVoiture(@PathVariable Long id, @RequestBody Voiture voitureDetails) {
        Optional<Voiture> voiture = voitureRepository.findById(id);
        if (voiture.isPresent()) {
            Voiture existingVoiture = voiture.get();
            existingVoiture.setMarque(voitureDetails.getMarque());
            existingVoiture.setModele(voitureDetails.getModele());
            existingVoiture.setCouleur(voitureDetails.getCouleur());
            existingVoiture.setImmatriculation(voitureDetails.getImmatriculation());
            existingVoiture.setAnnee(voitureDetails.getAnnee());
            existingVoiture.setPrix(voitureDetails.getPrix());
            Voiture updatedVoiture = voitureRepository.save(existingVoiture);
            return ResponseEntity.ok(updatedVoiture);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Supprimer une voiture par ID")
    public ResponseEntity<Void> deleteVoiture(@PathVariable Long id) {
        if (voitureRepository.existsById(id)) {
            voitureRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
