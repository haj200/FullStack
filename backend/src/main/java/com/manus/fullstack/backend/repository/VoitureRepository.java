package com.manus.fullstack.backend.repository;

import com.manus.fullstack.backend.domain.Voiture;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import com.manus.fullstack.backend.domain.Proprietaire;
@Repository
public interface VoitureRepository extends JpaRepository<Voiture, Long> {
    List<Voiture> findByProprietaire(Proprietaire proprietaire);
    List<Voiture> findByMarque(String marque);
    List<Voiture> findByModele(String modele);
    List<Voiture> findByCouleur(String couleur);
    List<Voiture> findByImmatriculation(String immatriculation);
    List<Voiture> findByAnnee(int annee);
    List<Voiture> findByPrix(int prix);
}
