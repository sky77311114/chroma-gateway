import { Target, Lightbulb, Award } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              About <span className="bg-gradient-primary bg-clip-text text-transparent">Us</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Delivering excellence through innovation and dedication
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in-up">
              <p className="text-lg text-foreground/90 leading-relaxed">
                We are a forward-thinking company dedicated to transforming businesses through cutting-edge digital solutions. 
                Our team combines creativity, technical expertise, and strategic thinking to deliver results that exceed expectations.
              </p>
              <p className="text-lg text-foreground/90 leading-relaxed">
                With years of experience and a passion for innovation, we've helped countless clients achieve their goals 
                and establish a strong digital presence.
              </p>
              
              <div className="grid sm:grid-cols-3 gap-6 pt-6">
                <div className="text-center p-4 rounded-lg bg-card border border-border">
                  <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">500+</div>
                  <div className="text-sm text-muted-foreground mt-1">Projects</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-card border border-border">
                  <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">98%</div>
                  <div className="text-sm text-muted-foreground mt-1">Satisfaction</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-card border border-border">
                  <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">15+</div>
                  <div className="text-sm text-muted-foreground mt-1">Years</div>
                </div>
              </div>
            </div>

            <div className="space-y-4 animate-scale-in">
              <div className="p-6 rounded-xl bg-card border border-border hover:border-primary transition-all group">
                <Target className="w-12 h-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
                <p className="text-muted-foreground">
                  To empower businesses with innovative digital solutions that drive growth and create lasting impact.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-card border border-border hover:border-secondary transition-all group">
                <Lightbulb className="w-12 h-12 text-secondary mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-semibold mb-2">Our Vision</h3>
                <p className="text-muted-foreground">
                  To be the leading force in digital transformation, setting new standards of excellence and innovation.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-card border border-border hover:border-accent transition-all group">
                <Award className="w-12 h-12 text-accent mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-semibold mb-2">Our Values</h3>
                <p className="text-muted-foreground">
                  Excellence, integrity, and innovation guide everything we do, ensuring exceptional results for our clients.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
