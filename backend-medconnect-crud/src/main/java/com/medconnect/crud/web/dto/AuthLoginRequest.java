package com.medconnect.crud.web.dto;

import com.medconnect.crud.domain.UserType;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotNull;

public class AuthLoginRequest {
  @Email
  @NotNull
  private String email;

  @NotNull
  private UserType userType;

  public String getEmail() {
    return email;
  }

  public void setEmail(String email) {
    this.email = email;
  }

  public UserType getUserType() {
    return userType;
  }

  public void setUserType(UserType userType) {
    this.userType = userType;
  }
}

