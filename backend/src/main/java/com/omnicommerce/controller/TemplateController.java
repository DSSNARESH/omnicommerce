package com.omnicommerce.controller;

import com.omnicommerce.entity.PlatformExportTemplate;
import com.omnicommerce.service.TemplateService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@RequestMapping("/api/templates")
@RequiredArgsConstructor
@Tag(name = "Template Management", description = "APIs for managing export templates")
public class TemplateController {
    private final TemplateService templateService;

    @PostMapping
    @Operation(summary = "Create a new template", description = "Adds a new export template")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "201", description = "Template created successfully"),
        @ApiResponse(responseCode = "400", description = "Invalid template data")
    })
    public ResponseEntity<PlatformExportTemplate> addTemplate(@RequestBody PlatformExportTemplate template) {
        PlatformExportTemplate savedTemplate = templateService.addTemplate(template);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedTemplate);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update an existing template", description = "Updates template information by ID")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "204", description = "Template updated successfully"),
        @ApiResponse(responseCode = "404", description = "Template not found")
    })
    public ResponseEntity<Void> updateTemplate(
            @Parameter(description = "Template ID") @PathVariable String id,
            @RequestBody PlatformExportTemplate template) {
        template.setId(id);
        templateService.updateTemplate(template);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a template", description = "Removes a template by ID")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "204", description = "Template deleted successfully"),
        @ApiResponse(responseCode = "404", description = "Template not found")
    })
    public ResponseEntity<Void> deleteTemplate(@Parameter(description = "Template ID") @PathVariable String id) {
        templateService.deleteTemplate(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get a template by ID", description = "Retrieves a specific template by its ID")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Template found"),
        @ApiResponse(responseCode = "404", description = "Template not found")
    })
    public ResponseEntity<PlatformExportTemplate> getTemplate(@Parameter(description = "Template ID") @PathVariable String id) {
        PlatformExportTemplate template = templateService.getTemplate(id);
        return ResponseEntity.ok(template);
    }

    @GetMapping
    @Operation(summary = "Get all templates", description = "Retrieves all export templates")
    @ApiResponse(responseCode = "200", description = "List of templates retrieved successfully")
    public ResponseEntity<List<PlatformExportTemplate>> getAllTemplates() {
        List<PlatformExportTemplate> templates = templateService.getAllTemplates();
        return ResponseEntity.ok(templates);
    }
}
