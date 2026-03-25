package com.omnicommerce.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "field_mappings")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class FieldMapping {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false)
    private String systemField;

    @Column(nullable = false)
    private String platformField;

    @ManyToOne
    @JoinColumn(name = "template_id", nullable = false)
    private PlatformExportTemplate template;
}
