import React from "react";
import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  Image,
  Font,
  Link,
} from "@react-pdf/renderer";

// Register a standard font (optional, but good for consistency)
// Font.register({ family: 'Helvetica', fonts: [{ src: 'https://fonts.gstatic.com/s/helvetica/v1/...' }] });
// We'll use default fonts for now to avoid network issues or missing files.

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: "Helvetica",
    backgroundColor: "#ffffff",
  },
  header: {
    marginBottom: 20,
    borderBottomWidth: 2,
    borderBottomColor: "#ea580c", // orange-600
    paddingBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111827", // gray-900
    textTransform: "uppercase",
  },
  subtitle: {
    fontSize: 12,
    color: "#ea580c", // orange-600
    marginTop: 5,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb", // gray-200
    paddingBottom: 5,
  },
  text: {
    fontSize: 10,
    color: "#4b5563", // gray-600
    lineHeight: 1.5,
    marginBottom: 5,
  },
  row: {
    flexDirection: "row",
    marginBottom: 5,
  },
  label: {
    width: 80,
    fontSize: 10,
    fontWeight: "bold",
    color: "#374151", // gray-700
  },
  value: {
    flex: 1,
    fontSize: 10,
    color: "#4b5563",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  gridItem: {
    width: "48%",
    marginBottom: 10,
  },
  imageContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 10,
  },
  image: {
    width: "30%",
    height: 100,
    objectFit: "cover",
    borderRadius: 5,
  },
  mainImage: {
    width: "100%",
    height: 200,
    objectFit: "cover",
    borderRadius: 5,
    marginBottom: 20,
  },
  timelineItem: {
    marginBottom: 10,
    paddingLeft: 10,
    borderLeftWidth: 2,
    borderLeftColor: "#ea580c",
  },
  timelinePhase: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#111827",
  },
  timelineDate: {
    fontSize: 9,
    color: "#9ca3af", // gray-400
    marginBottom: 2,
  },
  footer: {
    position: "absolute",
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: "center",
    fontSize: 8,
    color: "#9ca3af",
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    paddingTop: 10,
  },
  logo: {
    position: "absolute",
    top: 30,
    right: 40,
    width: 80,
    height: 80,
    objectFit: "contain",
  },
});

/**
 * PDF Document component for project details.
 *
 * @param {Object} props - Component properties.
 * @param {Object} props.project - Project data object.
 * @param {string} props.slug - Service slug (e.g., 'obras').
 * @returns {JSX.Element} Rendered PDF document.
 */
const ProjectPDF = ({ project, slug }) => {
  if (!project)
    return (
      <Document>
        <Page>
          <Text>No project data</Text>
        </Page>
      </Document>
    );

  // Filter out WebP images as @react-pdf/renderer doesn't support them
  // Only JPG, JPEG, and PNG are supported
  const filterCompatibleImages = (images) => {
    if (!images) return [];
    return images.filter((img) => {
      const extension = img.toLowerCase().split(".").pop();
      return ["jpg", "jpeg", "png"].includes(extension);
    });
  };

  const compatibleImages = filterCompatibleImages(project.images);
  const hasCompatibleImages = compatibleImages.length > 0;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Logo en margen superior derecho - clickeable */}
        <Link src="http://localhost:5173" style={styles.logo}>
          <Image
            src="/src/assets/images/logos.png"
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </Link>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>{project.title}</Text>
          <Text style={styles.subtitle}>
            {project.location} — {slug?.toUpperCase()}
          </Text>
        </View>

        {/* Main Image */}
        {hasCompatibleImages && (
          <Image src={compatibleImages[0]} style={styles.mainImage} />
        )}

        {/* Warning if no compatible images */}
        {!hasCompatibleImages && (
          <View style={styles.section}>
            <Text
              style={{ ...styles.text, color: "#ea580c", fontStyle: "italic" }}
            >
              Nota: Las imágenes de este proyecto están en formato WebP y no
              pueden ser incluidas en el PDF. Por favor, contacte a Branding
              Group para obtener las imágenes en formato JPG/PNG.
            </Text>
          </View>
        )}

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.text}>{project.description}</Text>
        </View>

        {/* Specs */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Especificaciones</Text>
          <View style={styles.grid}>
            <View style={styles.gridItem}>
              <View style={styles.row}>
                <Text style={styles.label}>Área:</Text>
                <Text style={styles.value}>{project.area}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Ubicación:</Text>
                <Text style={styles.value}>{project.location}</Text>
              </View>
            </View>
            <View style={styles.gridItem}>
              <View style={styles.row}>
                <Text style={styles.label}>Año:</Text>
                <Text style={styles.value}>{project.year}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Tipo:</Text>
                <Text style={styles.value}>{project.type}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Timeline */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Etapas del Proyecto</Text>
          {project.timeline?.map((step, index) => (
            <View key={index} style={styles.timelineItem}>
              <Text style={styles.timelinePhase}>{step.phase}</Text>
              <Text style={styles.timelineDate}>{step.date}</Text>
              <Text style={styles.text}>{step.description}</Text>
            </View>
          ))}
        </View>

        {/* Gallery (Remaining compatible images) */}
        {compatibleImages.length > 1 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Galería</Text>
            <View style={styles.imageContainer}>
              {compatibleImages.slice(1).map((img, index) => (
                <Image key={index} src={img} style={styles.image} />
              ))}
            </View>
          </View>
        )}

        {/* Footer */}
        <View style={styles.footer}>
          <Text>
            Proyecto desarrollado por Branding Group B — ©{" "}
            {new Date().getFullYear()}
          </Text>
        </View>
      </Page>
    </Document>
  );
};

export default ProjectPDF;
