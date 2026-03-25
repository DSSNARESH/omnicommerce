package com.omnicommerce.service;

import com.omnicommerce.entity.PlatformExportTemplate;
import com.omnicommerce.exception.ResourceNotFoundException;
import com.omnicommerce.repository.PlatformExportTemplateRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class TemplateService {
    private final PlatformExportTemplateRepository templateRepository;

    public PlatformExportTemplate addTemplate(PlatformExportTemplate template) {
        return templateRepository.save(template);
    }

    public void updateTemplate(PlatformExportTemplate template) {
        if (!templateRepository.existsById(template.getId())) {
            throw new ResourceNotFoundException("Template not found with id: " + template.getId());
        }
        templateRepository.save(template);
    }

    public void deleteTemplate(String id) {
        if (!templateRepository.existsById(id)) {
            throw new ResourceNotFoundException("Template not found with id: " + id);
        }
        templateRepository.deleteById(id);
    }

    @Transactional(readOnly = true)
    public PlatformExportTemplate getTemplate(String id) {
        return templateRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Template not found with id: " + id));
    }

    @Transactional(readOnly = true)
    public List<PlatformExportTemplate> getAllTemplates() {
        return templateRepository.findAll();
    }
}
