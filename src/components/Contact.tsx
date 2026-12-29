import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import emailjs from '@emailjs/browser';

const Contact = () => {
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    user_name: "",
    user_email: "",
    user_phone: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Inicializar EmailJS
  useEffect(() => {
    // TODO: Reemplaza con tu Public Key de EmailJS
    emailjs.init("zM2Q8lCJeIhdNkOsc");
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!formData.user_name.trim() || !formData.message.trim()) {
      toast({ title: "Completa tu consulta", description: "Ingresa tu nombre y cuéntanos qué necesitas.", variant: "destructive" });
      return;
    }
    setIsSubmitting(true);
    
    // Preparar la plantilla con los datos del formulario
    const templateParams = {
      from_name: formData.user_name.trim(),
      from_email: formData.user_email.trim(),
      from_phone: formData.user_phone.trim(),
      message: formData.message.trim(),
      to_name: "A2 Technology"
    };
    
    // Enviar el email usando EmailJS
    emailjs.send("service_o8zv8vb", "template_oacafiy", templateParams)
      .then((result) => {
        console.log('Email enviado!', result.text);
        toast({
          title: "Mensaje enviado",
          description: "Nos pondremos en contacto contigo lo antes posible.",
        });
        setFormData({
          user_name: "",
          user_email: "",
          user_phone: "",
          message: ""
        });
      }, (error) => {
        console.error('Error al enviar el email:', error.text);
        toast({
          title: "Error al enviar",
          description: "Hubo un problema al enviar tu mensaje. Por favor, intenta nuevamente.",
          variant: "destructive"
        });
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <section id="contact" className="section-padding bg-a2tech-surface">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="section-title">Tu próximo paso empieza con una conversación.</h2>
          <p className="section-subtitle">
            Cuéntanos qué necesita tu empresa. Revisemos juntos cómo podemos ayudarte.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="min-w-0">
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="user_name" className="block text-sm font-medium text-foreground/80 mb-1">
                  Nombre completo
                </label>
                <Input
                  id="user_name"
                  name="user_name" autoComplete="name" maxLength={120}
                  value={formData.user_name}
                  onChange={handleChange}
                  placeholder="Ingresa tu nombre"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="user_email" className="block text-sm font-medium text-foreground/80 mb-1">
                  Correo electrónico
                </label>
                <Input
                  id="user_email"
                  name="user_email" autoComplete="email" maxLength={254}
                  type="email"
                  value={formData.user_email}
                  onChange={handleChange}
                  placeholder="tu@email.com"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="user_phone" className="block text-sm font-medium text-foreground/80 mb-1">
                  Teléfono
                </label>
                <Input
                  id="user_phone"
                  name="user_phone" type="tel" autoComplete="tel" maxLength={30}
                  value={formData.user_phone}
                  onChange={handleChange}
                  placeholder="Opcional · tu número de teléfono"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground/80 mb-1">
                  Mensaje
                </label>
                <Textarea
                  id="message"
                  name="message" maxLength={4000}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="¿Qué proceso quieres mejorar o qué reto tecnológico tienes?"
                  rows={5}
                  required
                />
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-a2tech-blue hover:bg-a2tech-blue/90"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Enviando..." : "Enviar mensaje"}
              </Button>
              <p className="text-xs text-muted-foreground">
                Al enviar este formulario autorizas que A2 Technology te contacte para responder tu consulta.
                Consulta nuestra <a href="/privacidad" className="underline">política de privacidad</a> para conocer el tratamiento de tus datos.
              </p>
            </form>
          </div>
          
          <div className="bg-background rounded-lg p-8 border border-border">
            <h3 className="font-display text-xl font-bold mb-6 text-foreground">Información de contacto</h3>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="mr-4 mt-1 bg-a2tech-teal/10 p-2 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-a2tech-teal" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-foreground">Ubicaciones</p>
                  <p className="text-muted-foreground">Lima, Perú</p>
                  <p className="text-muted-foreground">Ayacucho, Perú</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="mr-4 mt-1 bg-a2tech-teal/10 p-2 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-a2tech-teal" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-foreground">Email</p>
                  <a href="mailto:contacto@a2technology.com.pe" className="[overflow-wrap:anywhere] text-a2tech-blue hover:text-a2tech-teal transition-colors">
                        contacto@a2technology.com.pe
                  </a>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="mr-4 mt-1 bg-a2tech-teal/10 p-2 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-a2tech-teal" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-foreground">Teléfono</p>
                  <a href="tel:+51931871964" className="text-a2tech-blue hover:text-a2tech-teal transition-colors">
                    +51 931 871 964
                  </a>
                  <div className="mt-2">
                    <a 
                      href="https://wa.me/51931871964?text=Hola%20A2%20Technology,%20estoy%20interesado%20en%20sus%20servicios." 
                      target="_blank"
                      rel="noopener noreferrer" 
                      className="inline-flex items-center bg-green-500 text-white px-3 py-1 rounded-md hover:bg-green-600 transition-colors"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                      </svg>
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
