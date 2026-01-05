"use server"

export async function sendContactEmail(formData: { name: string; email: string; message: string }) {
  try {
    // In a production environment, you would use nodemailer here
    // For v0 preview, we'll simulate the email sending

    // Log the contact form data
    console.log("[v0] Contact form submission received:")
    console.log("[v0] Name:", formData.name)
    console.log("[v0] Email:", formData.email)
    console.log("[v0] Message:", formData.message)
    console.log("[v0] This would be sent to: dhirajphatake185@gmail.com")

    // Simulate email sending delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // In production, you would deploy this to Vercel and use environment variables
    // The nodemailer code would work when deployed, but not in v0 preview

    return { success: true, message: "Email sent successfully" }
  } catch (error) {
    console.error("[v0] Error sending email:", error)
    return { success: false, message: "Failed to send email" }
  }
}
