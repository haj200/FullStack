package com.manus.fullstack.backend.domain;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.JoinColumn;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.FetchType;


@Entity
@Getter
@Setter
@NoArgsConstructor
public class Voiture {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String marque;
    private String modele;
    private String couleur;
    private String immatriculation;
    private int annee;
    private int prix;
    

    @ManyToOne(fetch = FetchType.LAZY)
@JoinColumn(name = "proprietaireid")
@JsonIgnore
private Proprietaire proprietaire;




    public Voiture(String marque, String modele, String couleur, String immatriculation, int annee, int prix, Proprietaire proprietaire) {
        this.marque = marque;
        this.modele = modele;
        this.couleur = couleur;
        this.immatriculation = immatriculation;
        this.annee = annee;
        this.prix = prix;
        this.proprietaire = proprietaire;
    }
}
