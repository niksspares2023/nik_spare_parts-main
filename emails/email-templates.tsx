import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components";

interface EmailTemplatesProps {
  subject: string;
  description: string;
  link: string;
  companyName?: string;
  logoUrl?: string;
  buttonText?: string;
}

const colors = {
  background: "#f4f4f7",
  card: "#ffffff",
  border: "#e6e6ef",
  text: "#1a1a2e",
  muted: "#6b7280",
  primary: "#4f46e5",
  primaryText: "#ffffff",
  link: "#4f46e5",
};

const fontStack =
  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

export default function EmailTemplates({
  subject,
  description,
  link,
  companyName = "Your Company",
  logoUrl,
  buttonText = "Verify email",
}: EmailTemplatesProps) {
  return (
    <Html lang="en">
      <Head />
      <Preview>{description}</Preview>
      <Body
        style={{
          margin: 0,
          padding: 0,
          backgroundColor: colors.background,
          fontFamily: fontStack,
          WebkitFontSmoothing: "antialiased",
        }}
      >
        <Container
          style={{
            maxWidth: "480px",
            margin: "0 auto",
            padding: "40px 16px",
          }}
        >
          {/* Brand */}
          <Section style={{ textAlign: "center", paddingBottom: "24px" }}>
            {logoUrl ? (
              <Img
                src={logoUrl}
                alt={companyName}
                height={40}
                style={{ margin: "0 auto", display: "block" }}
              />
            ) : (
              <Text
                style={{
                  margin: 0,
                  fontSize: "20px",
                  fontWeight: 700,
                  letterSpacing: "-0.01em",
                  color: colors.text,
                }}
              >
                {companyName}
              </Text>
            )}
          </Section>

          {/* Card */}
          <Section
            style={{
              backgroundColor: colors.card,
              borderRadius: "14px",
              border: `1px solid ${colors.border}`,
              padding: "40px 36px",
              boxShadow: "0 1px 3px rgba(16, 24, 40, 0.06)",
            }}
          >
            <Heading
              as="h1"
              style={{
                margin: "0 0 16px",
                fontSize: "24px",
                lineHeight: "32px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: colors.text,
                textAlign: "center",
              }}
            >
              {subject}
            </Heading>

            <Text
              style={{
                margin: "0 0 32px",
                fontSize: "15px",
                lineHeight: "24px",
                color: colors.muted,
                textAlign: "center",
              }}
            >
              {description}
            </Text>

            <Section style={{ textAlign: "center" }}>
              <Button
                href={link}
                style={{
                  backgroundColor: colors.primary,
                  color: colors.primaryText,
                  fontSize: "15px",
                  fontWeight: 600,
                  textDecoration: "none",
                  padding: "13px 28px",
                  borderRadius: "10px",
                  display: "inline-block",
                }}
              >
                {buttonText}
              </Button>
            </Section>

            <Hr
              style={{
                border: "none",
                borderTop: `1px solid ${colors.border}`,
                margin: "32px 0 24px",
              }}
            />

            <Text
              style={{
                margin: "0 0 8px",
                fontSize: "13px",
                lineHeight: "20px",
                color: colors.muted,
                textAlign: "center",
              }}
            >
              Or copy and paste this link into your browser:
            </Text>
            <Text
              style={{
                margin: 0,
                fontSize: "13px",
                lineHeight: "20px",
                textAlign: "center",
                wordBreak: "break-all",
              }}
            >
              <Link href={link} style={{ color: colors.link }}>
                {link}
              </Link>
            </Text>
          </Section>

          {/* Footer */}
          <Section style={{ textAlign: "center", padding: "24px 16px 0" }}>
            <Text
              style={{
                margin: "0 0 4px",
                fontSize: "12px",
                lineHeight: "18px",
                color: colors.muted,
              }}
            >
              If you didn&apos;t request this email, you can safely ignore it.
            </Text>
            <Text
              style={{
                margin: 0,
                fontSize: "12px",
                lineHeight: "18px",
                color: colors.muted,
              }}
            >
              &copy; {new Date().getFullYear()} {companyName}. All rights
              reserved.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
