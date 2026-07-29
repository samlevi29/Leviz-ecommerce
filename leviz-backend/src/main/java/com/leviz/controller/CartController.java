package com.leviz.controller;

import com.leviz.model.CartItem;
import com.leviz.model.Product;
import com.leviz.model.User;
import com.leviz.repository.CartItemRepository;
import com.leviz.repository.ProductRepository;
import com.leviz.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public CartController(CartItemRepository cartItemRepository, ProductRepository productRepository, UserRepository userRepository) {
        this.cartItemRepository = cartItemRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    @GetMapping
    public ResponseEntity<List<CartItem>> getCart(@AuthenticationPrincipal UserDetails userDetails) {
        User user = userRepository.findByEmail(userDetails.getUsername()).orElseThrow();
        return ResponseEntity.ok(cartItemRepository.findByUserId(user.getId()));
    }

    @PostMapping("/add")
    public ResponseEntity<?> addToCart(@AuthenticationPrincipal UserDetails userDetails, @RequestBody Map<String, Object> body) {
        User user = userRepository.findByEmail(userDetails.getUsername()).orElseThrow();
        Long productId = Long.parseLong(body.get("productId").toString());
        String size = body.getOrDefault("size", "M").toString();
        String color = body.getOrDefault("color", "Standard").toString();
        Integer quantity = Integer.parseInt(body.getOrDefault("quantity", 1).toString());

        Product product = productRepository.findById(productId).orElseThrow();

        List<CartItem> existingItems = cartItemRepository.findByUserId(user.getId());
        for (CartItem item : existingItems) {
            if (item.getProduct().getId().equals(productId) && size.equals(item.getSize()) && color.equals(item.getColor())) {
                item.setQuantity(item.getQuantity() + quantity);
                cartItemRepository.save(item);
                return ResponseEntity.ok(item);
            }
        }

        CartItem cartItem = new CartItem();
        cartItem.setUser(user);
        cartItem.setProduct(product);
        cartItem.setSize(size);
        cartItem.setColor(color);
        cartItem.setQuantity(quantity);

        return ResponseEntity.ok(cartItemRepository.save(cartItem));
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateQuantity(@PathVariable Long id, @RequestBody Map<String, Integer> body) {
        CartItem cartItem = cartItemRepository.findById(id).orElseThrow();
        Integer quantity = body.get("quantity");
        if (quantity <= 0) {
            cartItemRepository.delete(cartItem);
            return ResponseEntity.ok("Item removed");
        }
        cartItem.setQuantity(quantity);
        return ResponseEntity.ok(cartItemRepository.save(cartItem));
    }

    @DeleteMapping("/remove/{id}")
    public ResponseEntity<?> removeFromCart(@PathVariable Long id) {
        cartItemRepository.deleteById(id);
        return ResponseEntity.ok("Item deleted");
    }

    @DeleteMapping("/clear")
    @Transactional
    public ResponseEntity<?> clearCart(@AuthenticationPrincipal UserDetails userDetails) {
        User user = userRepository.findByEmail(userDetails.getUsername()).orElseThrow();
        cartItemRepository.deleteByUserId(user.getId());
        return ResponseEntity.ok("Cart cleared");
    }
}
