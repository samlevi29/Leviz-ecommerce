package com.leviz.controller;

import com.leviz.model.Review;
import com.leviz.model.User;
import com.leviz.repository.ReviewRepository;
import com.leviz.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {

    private final ReviewRepository reviewRepository;
    private final UserRepository userRepository;

    public ReviewController(ReviewRepository reviewRepository, UserRepository userRepository) {
        this.reviewRepository = reviewRepository;
        this.userRepository = userRepository;
    }

    @GetMapping("/product/{productId}")
    public ResponseEntity<List<Review>> getProductReviews(@PathVariable Long productId) {
        return ResponseEntity.ok(reviewRepository.findByProductIdOrderByCreatedAtDesc(productId));
    }

    @PostMapping
    public ResponseEntity<?> addReview(@AuthenticationPrincipal UserDetails userDetails, @RequestBody Review review) {
        User user = userRepository.findByEmail(userDetails.getUsername()).orElseThrow();
        review.setUserId(user.getId());
        review.setUserName(user.getName());
        return ResponseEntity.ok(reviewRepository.save(review));
    }
}
