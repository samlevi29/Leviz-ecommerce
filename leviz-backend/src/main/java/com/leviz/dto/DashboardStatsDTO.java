package com.leviz.dto;

import java.math.BigDecimal;

public class DashboardStatsDTO {
    private BigDecimal totalRevenue;
    private Long totalOrders;
    private Long totalProducts;
    private Long totalCustomers;
    private Long pendingOrders;

    public DashboardStatsDTO(BigDecimal totalRevenue, Long totalOrders, Long totalProducts, Long totalCustomers, Long pendingOrders) {
        this.totalRevenue = totalRevenue;
        this.totalOrders = totalOrders;
        this.totalProducts = totalProducts;
        this.totalCustomers = totalCustomers;
        this.pendingOrders = pendingOrders;
    }

    public BigDecimal getTotalRevenue() { return totalRevenue; }
    public Long getTotalOrders() { return totalOrders; }
    public Long getTotalProducts() { return totalProducts; }
    public Long getTotalCustomers() { return totalCustomers; }
    public Long getPendingOrders() { return pendingOrders; }
}
