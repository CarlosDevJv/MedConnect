package com.medconnect.crud.web;

import com.medconnect.crud.domain.UserType;
import com.medconnect.crud.repo.DoctorRepository;
import com.medconnect.crud.repo.ManagerRepository;
import com.medconnect.crud.repo.PatientRepository;
import com.medconnect.crud.repo.SecretaryRepository;
import com.medconnect.crud.web.dto.AuthLoginRequest;
import com.medconnect.crud.web.dto.AuthLoginResponse;
import com.medconnect.crud.web.error.NotFoundException;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
  private final PatientRepository patientRepository;
  private final DoctorRepository doctorRepository;
  private final SecretaryRepository secretaryRepository;
  private final ManagerRepository managerRepository;

  public AuthController(
      PatientRepository patientRepository,
      DoctorRepository doctorRepository,
      SecretaryRepository secretaryRepository,
      ManagerRepository managerRepository) {
    this.patientRepository = patientRepository;
    this.doctorRepository = doctorRepository;
    this.secretaryRepository = secretaryRepository;
    this.managerRepository = managerRepository;
  }

  @PostMapping("/login")
  public AuthLoginResponse login(@Valid @RequestBody AuthLoginRequest req) {
    String email = req.getEmail();
    UserType type = req.getUserType();

    return switch (type) {
      case PACIENTE -> patientRepository
          .findByEmailIgnoreCase(email)
          .map(p -> new AuthLoginResponse(p.getEmail(), p.getFullName(), UserType.PACIENTE))
          .orElseThrow(() -> new NotFoundException("Paciente não encontrado para o email informado."));
      case MEDICO -> doctorRepository
          .findByEmailIgnoreCase(email)
          .map(d -> new AuthLoginResponse(d.getEmail(), d.getFullName(), UserType.MEDICO))
          .orElseThrow(() -> new NotFoundException("Médico não encontrado para o email informado."));
      case SECRETARIA -> secretaryRepository
          .findByEmailIgnoreCase(email)
          .map(s -> new AuthLoginResponse(s.getEmail(), s.getFullName(), UserType.SECRETARIA))
          .orElseThrow(() -> new NotFoundException("Secretária não encontrada para o email informado."));
      case GESTOR -> managerRepository
          .findByEmailIgnoreCase(email)
          .map(m -> new AuthLoginResponse(m.getEmail(), m.getFullName(), UserType.GESTOR))
          .orElseThrow(() -> new NotFoundException("Gestor não encontrado para o email informado."));
    };
  }
}

