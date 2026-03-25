package com.omnicommerce.controller;

import com.omnicommerce.entity.PlatformExportTemplate;
import com.omnicommerce.service.TemplateService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/templates")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class TemplateController {
    private final TemplateService templateService;

    @PostMapping
    public ResponseEntity<PlatformExportTemplate> addTemplate(@RequestBody PlatformExportTemplate template) {
        PlatformExportTemplate savedTemplate = templateService.addTemplate(template);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedTemplate);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Void> updateTemplate(@PathVariable String id, @RequestBody PlatformExportTemplate template) {
        template.setId(id);
        templateService.updateTemplate(template);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTemplate(@PathVariable String id) {
        templateService.deleteTemplate(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}")
    public ResponseEntity<PlatformExportTemplate> getTemplate(@PathVariable String id) {
        PlatformExportTemplate template = templateService.getTemplate(id);
        return ResponseEntity.ok(template);
    }

    @GetMapping
    public ResponseEntity<List<PlatformExportTemplate>> getAllTemplates() {
        List<PlatformExportTemplate> templates = templateService.getAllTemplates();
        return ResponseEntity.ok(templates);
    }
}
