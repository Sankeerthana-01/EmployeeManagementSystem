package net.projects.emsbackend.dto;

import lombok.Data;

@Data
public class AdminLoginResponse {

	private String email;
	private String message;
	public AdminLoginResponse(String email, String message) {
		super();
		this.setEmail(email);
		this.setMessage(message);
	}
	public String getMessage() {
		return message;
	}
	public void setMessage(String message) {
		this.message = message;
	}
	public String getEmail() {
		return email;
	}
	public void setEmail(String email) {
		this.email = email;
	}
	
}