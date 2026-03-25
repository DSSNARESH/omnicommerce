package com.omnicommerce.entity;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class DashboardStats {
    private Long total;
    private Long active;
    private Long lowStock;
    private Long outOfStock;
}
