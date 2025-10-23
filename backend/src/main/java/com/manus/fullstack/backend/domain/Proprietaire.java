package com.manus.fullstack.backend.domain;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import com.fasterxml.jackson.annotation.JsonIgnore;

import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
public class Proprietaire {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long proprietaireid;
    private String prenom;
    private String nom;

    @OneToMany(mappedBy = "proprietaire", fetch = FetchType.LAZY)
    @JsonIgnore
    private List<Voiture> voitures;


    public Proprietaire(String prenom, String nom) {
        this.prenom = prenom;
        this.nom = nom;
    }
}
