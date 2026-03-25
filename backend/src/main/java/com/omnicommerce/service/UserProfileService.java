package com.omnicommerce.service;

import com.omnicommerce.entity.UserProfile;
import com.omnicommerce.repository.UserProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional
public class UserProfileService {
    private final UserProfileRepository userProfileRepository;

    public Optional<UserProfile> getUserProfile(String userId) {
        return userProfileRepository.findById(userId);
    }

    public UserProfile saveUserProfile(UserProfile profile) {
        return userProfileRepository.save(profile);
    }

    public void deleteUserProfile(String userId) {
        userProfileRepository.deleteById(userId);
    }
}
