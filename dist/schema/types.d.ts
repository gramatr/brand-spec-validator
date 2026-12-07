/**
 * Types describing the shape of brand-spec's `brand.yaml`.
 *
 * These are intentionally permissive — `brand.yaml` is hand-authored and
 * may contain notes/illustrative fields. We model only what the validator
 * uses to make rule decisions.
 */
import { z } from 'zod';
declare const FrontmatterFieldSchema: z.ZodObject<{
    type: z.ZodOptional<z.ZodString>;
    required: z.ZodOptional<z.ZodBoolean>;
    enum: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>;
    const: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>;
    format: z.ZodOptional<z.ZodString>;
    items: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    notes: z.ZodOptional<z.ZodString>;
    properties: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    required_when: z.ZodOptional<z.ZodString>;
}, z.core.$loose>;
export type FrontmatterField = z.infer<typeof FrontmatterFieldSchema>;
declare const FrontmatterMapSchema: z.ZodRecord<z.ZodString, z.ZodObject<{
    type: z.ZodOptional<z.ZodString>;
    required: z.ZodOptional<z.ZodBoolean>;
    enum: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>;
    const: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>;
    format: z.ZodOptional<z.ZodString>;
    items: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    notes: z.ZodOptional<z.ZodString>;
    properties: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    required_when: z.ZodOptional<z.ZodString>;
}, z.core.$loose>>;
export type FrontmatterMap = z.infer<typeof FrontmatterMapSchema>;
declare const FileEntrySchema: z.ZodObject<{
    path: z.ZodOptional<z.ZodString>;
    pattern: z.ZodOptional<z.ZodString>;
    glob: z.ZodOptional<z.ZodString>;
    required: z.ZodOptional<z.ZodBoolean>;
    recommended: z.ZodOptional<z.ZodBoolean>;
    min_files: z.ZodOptional<z.ZodNumber>;
    notes: z.ZodOptional<z.ZodString>;
    frontmatter: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        type: z.ZodOptional<z.ZodString>;
        required: z.ZodOptional<z.ZodBoolean>;
        enum: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>;
        const: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>;
        format: z.ZodOptional<z.ZodString>;
        items: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        notes: z.ZodOptional<z.ZodString>;
        properties: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        required_when: z.ZodOptional<z.ZodString>;
    }, z.core.$loose>>>;
    body_sections_recommended: z.ZodOptional<z.ZodArray<z.ZodString>>;
    file_header_convention: z.ZodOptional<z.ZodString>;
}, z.core.$loose>;
export type FileEntry = z.infer<typeof FileEntrySchema>;
declare const DirectoryEntrySchema: z.ZodObject<{
    path: z.ZodString;
    required: z.ZodOptional<z.ZodBoolean>;
    recommended: z.ZodOptional<z.ZodBoolean>;
    notes: z.ZodOptional<z.ZodString>;
    contents: z.ZodOptional<z.ZodArray<z.ZodObject<{
        path: z.ZodOptional<z.ZodString>;
        pattern: z.ZodOptional<z.ZodString>;
        glob: z.ZodOptional<z.ZodString>;
        required: z.ZodOptional<z.ZodBoolean>;
        recommended: z.ZodOptional<z.ZodBoolean>;
        min_files: z.ZodOptional<z.ZodNumber>;
        notes: z.ZodOptional<z.ZodString>;
        frontmatter: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            type: z.ZodOptional<z.ZodString>;
            required: z.ZodOptional<z.ZodBoolean>;
            enum: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>;
            const: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>;
            format: z.ZodOptional<z.ZodString>;
            items: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            notes: z.ZodOptional<z.ZodString>;
            properties: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            required_when: z.ZodOptional<z.ZodString>;
        }, z.core.$loose>>>;
        body_sections_recommended: z.ZodOptional<z.ZodArray<z.ZodString>>;
        file_header_convention: z.ZodOptional<z.ZodString>;
    }, z.core.$loose>>>;
}, z.core.$loose>;
export type DirectoryEntry = z.infer<typeof DirectoryEntrySchema>;
declare const LayerSchema: z.ZodObject<{
    required: z.ZodOptional<z.ZodBoolean>;
    recommended: z.ZodOptional<z.ZodBoolean>;
    description: z.ZodOptional<z.ZodString>;
    files: z.ZodOptional<z.ZodArray<z.ZodObject<{
        path: z.ZodOptional<z.ZodString>;
        pattern: z.ZodOptional<z.ZodString>;
        glob: z.ZodOptional<z.ZodString>;
        required: z.ZodOptional<z.ZodBoolean>;
        recommended: z.ZodOptional<z.ZodBoolean>;
        min_files: z.ZodOptional<z.ZodNumber>;
        notes: z.ZodOptional<z.ZodString>;
        frontmatter: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            type: z.ZodOptional<z.ZodString>;
            required: z.ZodOptional<z.ZodBoolean>;
            enum: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>;
            const: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>;
            format: z.ZodOptional<z.ZodString>;
            items: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            notes: z.ZodOptional<z.ZodString>;
            properties: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            required_when: z.ZodOptional<z.ZodString>;
        }, z.core.$loose>>>;
        body_sections_recommended: z.ZodOptional<z.ZodArray<z.ZodString>>;
        file_header_convention: z.ZodOptional<z.ZodString>;
    }, z.core.$loose>>>;
    directories: z.ZodOptional<z.ZodArray<z.ZodObject<{
        path: z.ZodString;
        required: z.ZodOptional<z.ZodBoolean>;
        recommended: z.ZodOptional<z.ZodBoolean>;
        notes: z.ZodOptional<z.ZodString>;
        contents: z.ZodOptional<z.ZodArray<z.ZodObject<{
            path: z.ZodOptional<z.ZodString>;
            pattern: z.ZodOptional<z.ZodString>;
            glob: z.ZodOptional<z.ZodString>;
            required: z.ZodOptional<z.ZodBoolean>;
            recommended: z.ZodOptional<z.ZodBoolean>;
            min_files: z.ZodOptional<z.ZodNumber>;
            notes: z.ZodOptional<z.ZodString>;
            frontmatter: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                type: z.ZodOptional<z.ZodString>;
                required: z.ZodOptional<z.ZodBoolean>;
                enum: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>;
                const: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>;
                format: z.ZodOptional<z.ZodString>;
                items: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
                notes: z.ZodOptional<z.ZodString>;
                properties: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
                required_when: z.ZodOptional<z.ZodString>;
            }, z.core.$loose>>>;
            body_sections_recommended: z.ZodOptional<z.ZodArray<z.ZodString>>;
            file_header_convention: z.ZodOptional<z.ZodString>;
        }, z.core.$loose>>>;
    }, z.core.$loose>>>;
}, z.core.$loose>;
export type Layer = z.infer<typeof LayerSchema>;
declare const ValidationRuleSchema: z.ZodObject<{
    id: z.ZodString;
    rule: z.ZodString;
    severity: z.ZodOptional<z.ZodEnum<{
        error: "error";
        warn: "warn";
        info: "info";
    }>>;
}, z.core.$loose>;
export type ValidationRule = z.infer<typeof ValidationRuleSchema>;
export declare const BrandSpecSchema: z.ZodObject<{
    schema_version: z.ZodNumber;
    contract_name: z.ZodString;
    contract_version: z.ZodString;
    conventions: z.ZodOptional<z.ZodObject<{
        file_format: z.ZodOptional<z.ZodString>;
        data_format: z.ZodOptional<z.ZodString>;
        frontmatter: z.ZodOptional<z.ZodObject<{
            syntax: z.ZodOptional<z.ZodString>;
            presence: z.ZodOptional<z.ZodString>;
            common_fields: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                type: z.ZodOptional<z.ZodString>;
                required: z.ZodOptional<z.ZodBoolean>;
                enum: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>;
                const: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>;
                format: z.ZodOptional<z.ZodString>;
                items: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
                notes: z.ZodOptional<z.ZodString>;
                properties: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
                required_when: z.ZodOptional<z.ZodString>;
            }, z.core.$loose>>>;
        }, z.core.$loose>>;
        file_naming: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        reserved_prefixes: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, z.core.$loose>>;
    layers: z.ZodRecord<z.ZodString, z.ZodObject<{
        required: z.ZodOptional<z.ZodBoolean>;
        recommended: z.ZodOptional<z.ZodBoolean>;
        description: z.ZodOptional<z.ZodString>;
        files: z.ZodOptional<z.ZodArray<z.ZodObject<{
            path: z.ZodOptional<z.ZodString>;
            pattern: z.ZodOptional<z.ZodString>;
            glob: z.ZodOptional<z.ZodString>;
            required: z.ZodOptional<z.ZodBoolean>;
            recommended: z.ZodOptional<z.ZodBoolean>;
            min_files: z.ZodOptional<z.ZodNumber>;
            notes: z.ZodOptional<z.ZodString>;
            frontmatter: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                type: z.ZodOptional<z.ZodString>;
                required: z.ZodOptional<z.ZodBoolean>;
                enum: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>;
                const: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>;
                format: z.ZodOptional<z.ZodString>;
                items: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
                notes: z.ZodOptional<z.ZodString>;
                properties: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
                required_when: z.ZodOptional<z.ZodString>;
            }, z.core.$loose>>>;
            body_sections_recommended: z.ZodOptional<z.ZodArray<z.ZodString>>;
            file_header_convention: z.ZodOptional<z.ZodString>;
        }, z.core.$loose>>>;
        directories: z.ZodOptional<z.ZodArray<z.ZodObject<{
            path: z.ZodString;
            required: z.ZodOptional<z.ZodBoolean>;
            recommended: z.ZodOptional<z.ZodBoolean>;
            notes: z.ZodOptional<z.ZodString>;
            contents: z.ZodOptional<z.ZodArray<z.ZodObject<{
                path: z.ZodOptional<z.ZodString>;
                pattern: z.ZodOptional<z.ZodString>;
                glob: z.ZodOptional<z.ZodString>;
                required: z.ZodOptional<z.ZodBoolean>;
                recommended: z.ZodOptional<z.ZodBoolean>;
                min_files: z.ZodOptional<z.ZodNumber>;
                notes: z.ZodOptional<z.ZodString>;
                frontmatter: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                    type: z.ZodOptional<z.ZodString>;
                    required: z.ZodOptional<z.ZodBoolean>;
                    enum: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>>;
                    const: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodBoolean]>>;
                    format: z.ZodOptional<z.ZodString>;
                    items: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
                    notes: z.ZodOptional<z.ZodString>;
                    properties: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
                    required_when: z.ZodOptional<z.ZodString>;
                }, z.core.$loose>>>;
                body_sections_recommended: z.ZodOptional<z.ZodArray<z.ZodString>>;
                file_header_convention: z.ZodOptional<z.ZodString>;
            }, z.core.$loose>>>;
        }, z.core.$loose>>>;
    }, z.core.$loose>>;
    validation: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        rule: z.ZodString;
        severity: z.ZodOptional<z.ZodEnum<{
            error: "error";
            warn: "warn";
            info: "info";
        }>>;
    }, z.core.$loose>>;
}, z.core.$loose>;
export type BrandSpec = z.infer<typeof BrandSpecSchema>;
export {};
//# sourceMappingURL=types.d.ts.map