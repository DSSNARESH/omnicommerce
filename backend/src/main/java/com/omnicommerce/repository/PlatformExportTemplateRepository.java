package com.omnicommerce.repository;

import com.omnicommerce.entity.PlatformExportTemplate;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PlatformExportTemplateRepository extends JpaRepository<PlatformExportTemplate, String> {
}
