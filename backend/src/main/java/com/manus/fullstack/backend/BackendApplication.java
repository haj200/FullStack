package com.manus.fullstack.backend;

import com.manus.fullstack.backend.domain.Proprietaire;
import com.manus.fullstack.backend.domain.Voiture;
import com.manus.fullstack.backend.repository.ProprietaireRepository;
import com.manus.fullstack.backend.repository.VoitureRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication
@EnableJpaRepositories(basePackages = "com.manus.fullstack.backend.repository")
public class BackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(BackendApplication.class, args);
	}

	@Bean
	CommandLineRunner runner(VoitureRepository voitureRepository, ProprietaireRepository proprietaireRepository) {
		return args -> {
			// Ajouter des propriétaires
			Proprietaire p1 = new Proprietaire("Jean", "Dupont");
			Proprietaire p2 = new Proprietaire("Marie", "Durand");

			proprietaireRepository.save(p1);
			proprietaireRepository.save(p2);

			// Ajouter des voitures
			voitureRepository.save(new Voiture("Ford", "Focus", "Rouge", "ABC-123", 2020, 25000, p1));
			voitureRepository.save(new Voiture("Toyota", "Corolla", "Bleu", "DEF-456", 2021, 28000, p1));
			voitureRepository.save(new Voiture("BMW", "X5", "Noir", "GHI-789", 2022, 65000, p2));
			voitureRepository.save(new Voiture("Mercedes", "Classe A", "Blanc", "JKL-012", 2023, 40000, p2));
		};
	}
}
