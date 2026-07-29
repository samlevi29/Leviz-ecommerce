package com.leviz.controller;

import com.leviz.model.Product;
import com.leviz.model.User;
import com.leviz.model.WishlistItem;
import com.leviz.repository.ProductRepository;
import com.leviz.repository.UserRepository;
import com.leviz.repository.WishlistItemRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/wishlist")
public class WishlistController {

    private final WishlistItemRepository wishlistRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public WishlistController(WishlistItemRepository wishlistRepository, ProductRepository productRepository, UserRepository userRepository) {
        this.wishlistRepository = wishlistRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    @GetMapping
    public ResponseEntity<List<WishlistItem>> getWishlist(@AuthenticationPrincipal UserDetails userDetails) {
        User user = userRepository.findByEmail(userDetails.getUsername()).orElseThrow();
        return ResponseEntity.ok(wishlistRepository.findByUserId(user.getId()));
    }

    @PostMapping("/toggle/{productId}")
    public ResponseEntity<?> toggleWishlist(@AuthenticationPrincipal UserDetails userDetails, @PathVariable Long productId) {
        User user = userRepository.findByEmail(userDetails.getUsername()).orElseThrow();
        Optional<WishlistItem> existing = wishlistRepository.findByUserIdAndProductId(user.getId(), productId);

        if (existing.isPresent()) {
            wishlistRepository.delete(existing.get());
            return ResponseEntity.ok("Removed from wishlist");
        } else {
            Product product = productRepository.findById(productId).orElseThrow();
            WishlistItem item = new WishlistItem();
            item.setUser(user);
            item.setProduct(product);
            wishlistRepository.save(item);
            return ResponseEntity.ok("Added to wishlist");
        }
    }
}
