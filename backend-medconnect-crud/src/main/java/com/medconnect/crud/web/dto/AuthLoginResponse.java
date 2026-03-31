package com.medconnect.crud.web.dto;

import com.medconnect.crud.domain.UserType;

public class AuthLoginResponse {
  private String email;
  private String fullName;
  private UserType userType;

  public AuthLoginResponse() {}

  public AuthLoginResponse(String email, String fullName, UserType userType) {
    this.email = email;
    this.fullName = fullName;
    this.userType = userType;
  }

  public String getEmail() {
    return email;
  }

  public void setEmail(String email) {
    this.email = email;
  }

  public String getFullName() {
    return fullName;
  }

  public void setFullName(String fullName) {
    this.fullName = fullName;
  }

  public UserType getUserType() {
    return userType;
  }

  public void setUserType(UserType userType) {
    this.userType = userType;
  }
}

