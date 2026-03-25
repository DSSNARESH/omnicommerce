package com.omnicommerce.controller;

import com.omnicommerce.entity.UserProfile;
import com.omnicommerce.service.UserProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@RequestMapping("/api/users/profile")
@RequiredArgsConstructor
@Tag(name = "User Profile Management", description = "APIs for managing user profiles")
public class UserProfileController {
    private final UserProfileService userProfileService;

    @GetMapping("/{userId}")
    @Operation(summary = "Get user profile", description = "Retrieves a user profile by user ID")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "User profile found"),
        @ApiResponse(responseCode = "404", description = "User profile not found")
    })
    public ResponseEntity<UserProfile> getUserProfile(@Parameter(description = "User ID") @PathVariable String userId) {
        Optional<UserProfile> profile = userProfileService.getUserProfile(userId);
        return profile.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    @Operation(summary = "Save user profile", description = "Creates or updates a user profile")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "201", description = "User profile saved successfully"),
        @ApiResponse(responseCode = "400", description = "Invalid profile data")
    })
    public ResponseEntity<UserProfile> saveUserProfile(@RequestBody UserProfile profile) {
        UserProfile savedProfile = userProfileService.saveUserProfile(profile);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedProfile);
    }

    @PutMapping("/{userId}")
    public ResponseEntity<UserProfile> updateUserProfile(@PathVariable String userId, @RequestBody UserProfile profile) {
        profile.setUserId(userId);
        UserProfile updatedProfile = userProfileService.saveUserProfile(profile);
        return ResponseEntity.ok(updatedProfile);
    }

    @DeleteMapping("/{userId}")
    public ResponseEntity<Void> deleteUserProfile(@PathVariable String userId) {
        userProfileService.deleteUserProfile(userId);
        return ResponseEntity.noContent().build();
    }
}
