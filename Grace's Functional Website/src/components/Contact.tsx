import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Mail, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
    
    // Reset form after 5 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-pink-600 mb-4">Get In Touch</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Have a question, suggestion, or just want to say hello? I'd love to hear from you! 
          Fill out the form below and I'll get back to you as soon as possible.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Contact Info */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center space-x-2 text-pink-500 mb-2">
                <Mail className="w-5 h-5" />
                <CardTitle className="text-lg">Email</CardTitle>
              </div>
              <CardDescription>grace@diycrafts.com</CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center space-x-2 text-pink-500 mb-2">
                <MessageSquare className="w-5 h-5" />
                <CardTitle className="text-lg">Response Time</CardTitle>
              </div>
              <CardDescription>I typically respond within 24-48 hours</CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-pink-50 border-pink-200">
            <CardHeader>
              <CardTitle className="text-lg text-pink-600">Stay Connected</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-3">Follow for daily inspiration and new tutorials!</p>
              <div className="flex space-x-3">
                <Button variant="outline" size="sm" className="text-pink-600 border-pink-300">
                  Instagram
                </Button>
                <Button variant="outline" size="sm" className="text-pink-600 border-pink-300">
                  Pinterest
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contact Form */}
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-pink-600">Send a Message</CardTitle>
              <CardDescription>Fill out the form and I'll respond to your email address</CardDescription>
            </CardHeader>
            <CardContent>
              {submitted ? (
                <Alert className="bg-green-50 border-green-200">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <AlertTitle className="text-green-800">Message Sent!</AlertTitle>
                  <AlertDescription className="text-green-700">
                    Thank you for reaching out! I've received your message and will get back to you soon.
                  </AlertDescription>
                </Alert>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Your Name</Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Jane Doe"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="jane@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      name="subject"
                      placeholder="What's this about?"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell me what's on your mind..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="resize-none"
                    />
                  </div>

                  <Button type="submit" className="w-full bg-pink-500 hover:bg-pink-600">
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>

                  <p className="text-gray-500 text-sm text-center">
                    Note: This is a demo form. In a real implementation, this would send an email or save to a database.
                  </p>
                </form>
              )}
            </CardContent>
          </Card>

          {/* FAQ Section */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-pink-600">Frequently Asked Questions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="text-gray-900 mb-1">Can I suggest a tutorial topic?</h4>
                <p className="text-gray-600">Absolutely! I love hearing what projects you'd like to see. Send me your ideas using the form above.</p>
              </div>
              <div>
                <h4 className="text-gray-900 mb-1">Do you offer custom tutorials or workshops?</h4>
                <p className="text-gray-600">Yes! Contact me with details about what you're looking for and we can discuss options.</p>
              </div>
              <div>
                <h4 className="text-gray-900 mb-1">Can I share your tutorials?</h4>
                <p className="text-gray-600">Please do! Just make sure to credit Grace's DIY Crafts and link back to the original tutorial.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
