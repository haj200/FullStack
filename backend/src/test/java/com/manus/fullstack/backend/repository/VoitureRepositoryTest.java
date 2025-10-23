package com.manus.fullstack.backend.repository;

import com.manus.fullstack.backend.domain.Voiture;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
public class VoitureRepositoryTest {

    @Autowired
    private VoitureRepository voitureRepository;

    @Autowired
    private ProprietaireRepository proprietaireRepository;

    @Test
    void saveVoiture() {
        // Créer un propriétaire pour la relation
        Proprietaire p = proprietaireRepository.save(new Proprietaire("Test", "Proprietaire"));

        // Créer et sauvegarder une voiture
        Voiture voiture = new Voiture("MarqueTest", "ModeleTest", "CouleurTest", "ABC-000", 2024, 10000, p);
        voitureRepository.save(voiture);

        // Vérifier que la voiture est bien sauvegardée
        assertThat(voiture.getId()).isNotNull();
    }

    @Test
    void deleteVoitures() {
        // Supprimer toutes les voitures
        voitureRepository.deleteAll();

        // Vérifier que la liste est vide
        assertThat(voitureRepository.findAll()).isEmpty();
    }
}
