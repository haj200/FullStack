package com.manus.fullstack.backend.repository;

import com.manus.fullstack.backend.domain.Proprietaire;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
@Repository
public interface ProprietaireRepository extends JpaRepository<Proprietaire, Long> {
    List<Proprietaire> findAll();
    List<Proprietaire> findByNom(String nom);
    List<Proprietaire> findByPrenom(String prenom);
    List<Proprietaire> findByNomAndPrenom(String nom, String prenom);
    List<Proprietaire> findByNomOrPrenom(String nom, String prenom);
    List<Proprietaire> findByNomContaining(String nom);
    List<Proprietaire> findByPrenomContaining(String prenom);
    List<Proprietaire> findByNomContainingOrPrenomContaining(String nom, String prenom);
    List<Proprietaire> findByNomContainingAndPrenomContaining(String nom, String prenom);
}
