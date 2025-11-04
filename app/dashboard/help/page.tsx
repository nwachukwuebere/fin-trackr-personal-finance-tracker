"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ChevronDown, Send, MessageCircle, FileText, Video, Users } from "lucide-react"

export default function HelpSupportPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [showContactForm, setShowContactForm] = useState(false)
  const [supportTickets, setSupportTickets] = useState([
    { id: 1, title: "Upload file error", status: "resolved", date: "2024-01-10", message: "Unable to upload CSV file" },
    {
      id: 2,
      title: "Dashboard not loading",
      status: "in-progress",
      date: "2024-01-12",
      message: "Dashboard takes time to load",
    },
  ])

  const faqs = [
    {
      question: "How do I upload my financial data?",
      answer:
        "Go to the Upload Data section, download the template, fill it with your data, and drag-drop or select the file to upload. Your data will be processed and automatically added to your dashboard.",
    },
    {
      question: "What file formats are supported?",
      answer:
        "We support Excel (.xlsx, .xls) and CSV (.csv) files. Make sure your file follows our template format for best results.",
    },
    {
      question: "How often should I back up my data?",
      answer:
        "We recommend exporting your data monthly. Go to Reports > Export Report to download your financial data as PDF or Excel.",
    },
    {
      question: "Can I delete a transaction?",
      answer:
        "Yes! Go to Transactions, find the transaction you want to delete, and click the delete icon. This action cannot be undone, so be careful.",
    },
    {
      question: "How do I reset my password?",
      answer:
        "Click on your profile dropdown in the top-right corner, select Settings, and then choose 'Change Password'. Follow the prompts to set a new password.",
    },
    {
      question: "Is my financial data secure?",
      answer:
        "Yes! All data is encrypted and stored securely. We comply with industry-standard security practices and never share your data with third parties.",
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-foreground">Help & Support</h1>
        <p className="text-muted-foreground mt-2">Find answers and get support</p>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="pt-6 text-center">
            <FileText size={40} className="mx-auto mb-2 text-primary" />
            <h3 className="font-semibold text-foreground mb-2">Documentation</h3>
            <p className="text-sm text-muted-foreground">Read our comprehensive guides</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="pt-6 text-center">
            <Video size={40} className="mx-auto mb-2 text-primary" />
            <h3 className="font-semibold text-foreground mb-2">Tutorials</h3>
            <p className="text-sm text-muted-foreground">Watch step-by-step videos</p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="pt-6 text-center">
            <Users size={40} className="mx-auto mb-2 text-primary" />
            <h3 className="font-semibold text-foreground mb-2">Community</h3>
            <p className="text-sm text-muted-foreground">Join our community forum</p>
          </CardContent>
        </Card>
      </div>

      {/* FAQ Section */}
      <Card>
        <CardHeader>
          <CardTitle>Frequently Asked Questions</CardTitle>
          <CardDescription>Find quick answers to common questions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-border rounded-lg">
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full px-4 py-4 flex items-start justify-between hover:bg-accent transition-colors text-left"
              >
                <span className="font-medium text-foreground pr-4">{faq.question}</span>
                <ChevronDown
                  size={20}
                  className={`text-muted-foreground flex-shrink-0 transition-transform ${openFaq === index ? "rotate-180" : ""}`}
                />
              </button>
              {openFaq === index && (
                <div className="px-4 py-3 border-t border-border bg-muted">
                  <p className="text-sm text-muted-foreground">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Contact Support Section */}
      <Card>
        <CardHeader>
          <CardTitle>Still need help?</CardTitle>
          <CardDescription>Get in touch with our support team</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border border-border rounded-lg">
              <p className="font-semibold text-foreground mb-2">Email Support</p>
              <p className="text-sm text-muted-foreground mb-3">support@fintrackr.com</p>
              <p className="text-xs text-muted-foreground">Response time: 24 hours</p>
            </div>
            <div className="p-4 border border-border rounded-lg">
              <p className="font-semibold text-foreground mb-2">Live Chat</p>
              <p className="text-sm text-muted-foreground mb-3">Available Mon-Fri, 9am-6pm</p>
              <Button size="sm" variant="outline" className="w-full gap-2 bg-transparent">
                <MessageCircle size={16} />
                Start Chat
              </Button>
            </div>
            <div className="p-4 border border-border rounded-lg">
              <p className="font-semibold text-foreground mb-2">Contact Form</p>
              <p className="text-sm text-muted-foreground mb-3">Send us a message</p>
              <Button size="sm" onClick={() => setShowContactForm(true)} className="w-full gap-2">
                <Send size={16} />
                Contact Us
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Support Tickets */}
      <Card>
        <CardHeader>
          <CardTitle>Your Support Tickets</CardTitle>
          <CardDescription>Track your support requests</CardDescription>
        </CardHeader>
        <CardContent>
          {supportTickets.length > 0 ? (
            <div className="space-y-3">
              {supportTickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="flex items-start justify-between p-4 border border-border rounded-lg hover:bg-accent transition-colors"
                >
                  <div>
                    <h4 className="font-medium text-foreground">{ticket.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{ticket.message}</p>
                    <p className="text-xs text-muted-foreground mt-2">Created: {ticket.date}</p>
                  </div>
                  <div className="text-right">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                        ticket.status === "resolved"
                          ? "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-100"
                          : "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-100"
                      }`}
                    >
                      {ticket.status === "resolved" ? "Resolved" : "In Progress"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-8">No support tickets yet</p>
          )}
        </CardContent>
      </Card>

      {/* Resources */}
      <Card>
        <CardHeader>
          <CardTitle>Resources</CardTitle>
          <CardDescription>Additional helpful links</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <a
            href="#"
            className="flex items-center p-3 rounded-lg hover:bg-accent transition-colors text-foreground font-medium"
          >
            ➜ Privacy Policy
          </a>
          <a
            href="#"
            className="flex items-center p-3 rounded-lg hover:bg-accent transition-colors text-foreground font-medium"
          >
            ➜ Terms & Conditions
          </a>
          <a
            href="#"
            className="flex items-center p-3 rounded-lg hover:bg-accent transition-colors text-foreground font-medium"
          >
            ➜ Security Guidelines
          </a>
          <a
            href="#"
            className="flex items-center p-3 rounded-lg hover:bg-accent transition-colors text-foreground font-medium"
          >
            ➜ API Documentation
          </a>
        </CardContent>
      </Card>

      {/* Contact Form Modal */}
      {showContactForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Contact Support</CardTitle>
              <CardDescription>Tell us how we can help</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Name</label>
                  <Input placeholder="Your name" required />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Email</label>
                  <Input type="email" placeholder="your@email.com" required />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Subject</label>
                  <Input placeholder="What is your issue about?" required />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Message</label>
                  <textarea
                    placeholder="Describe your issue..."
                    rows={4}
                    className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  ></textarea>
                </div>
                <div className="flex gap-2 pt-4">
                  <Button onClick={() => setShowContactForm(false)} variant="outline" className="flex-1">
                    Cancel
                  </Button>
                  <Button type="submit" className="flex-1 gap-2">
                    <Send size={16} />
                    Send
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
