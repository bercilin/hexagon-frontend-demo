import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { loginAsync, signupAsync } from "@/store/slices/authSlice";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { ShoppingBag, Phone, KeyRound } from "lucide-react";
import { useEffect } from "react";

// Step 1 schemas
const loginStep1Schema = Yup.object({
  mobile: Yup.string().matches(/^[0-9]{10}$/, "Enter valid 10-digit mobile").required("Mobile is required"),
});

const signupStep1Schema = Yup.object({
  name: Yup.string().min(2, "Min 2 characters").required("Name is required"),
  mobile: Yup.string().matches(/^[0-9]{10}$/, "Enter valid 10-digit mobile").required("Mobile is required"),
});

// Step 2 schema
const otpSchema = Yup.object({
  otp: Yup.string().matches(/^[0-9]{6}$/, "Enter valid 6-digit OTP").required("OTP is required"),
});

const Auth = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user, isLoading } = useAppSelector((state) => state.auth);
  const { toast } = useToast();
  const [loginStep, setLoginStep] = useState(1);
  const [signupStep, setSignupStep] = useState(1);
  const [loginMobile, setLoginMobile] = useState("");
  const [signupData, setSignupData] = useState({ name: "", mobile: "" });

  useEffect(() => {
    if (user) navigate("/");
  }, [user, navigate]);

  const handleSendLoginOtp = async (values: { mobile: string }) => {
    setLoginMobile(values.mobile);
    // Simulate OTP send
    toast({ title: "OTP Sent!", description: `OTP sent to ${values.mobile}` });
    setLoginStep(2);
  };

  const handleVerifyLoginOtp = async (values: { otp: string }) => {
    try {
      // Simulate login with mobile + OTP
      await dispatch(loginAsync({ email: `${loginMobile}@hexagon.com`, password: values.otp })).unwrap();
      toast({ title: "Welcome back!", description: "Logged in successfully" });
      navigate("/");
    } catch (error: any) {
      toast({ title: "Login failed", description: error || "Invalid OTP", variant: "destructive" });
    }
  };

  const handleSendSignupOtp = async (values: { name: string; mobile: string }) => {
    setSignupData(values);
    // Simulate OTP send
    toast({ title: "OTP Sent!", description: `OTP sent to ${values.mobile}` });
    setSignupStep(2);
  };

  const handleVerifySignupOtp = async (values: { otp: string }) => {
    try {
      // Simulate signup with data + OTP verification
      await dispatch(signupAsync({ 
        email: `${signupData.mobile}@hexagon.com`, 
        password: values.otp,
        name: signupData.name 
      })).unwrap();
      toast({ title: "Account created!", description: "Welcome to HEXAGON" });
      navigate("/");
    } catch (error: any) {
      toast({ title: "Signup failed", description: error || "Try again", variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-muted/20 to-background p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2 mb-4">
            <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center">
              <ShoppingBag className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              HEXAGON
            </span>
          </Link>
          <p className="text-muted-foreground">Sign in to continue shopping</p>
        </div>

        <Card className="shadow-soft-lg">
          <CardHeader>
            <CardTitle>Authentication</CardTitle>
            <CardDescription>Login or create a new account</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="login" className="w-full" onValueChange={() => { setLoginStep(1); setSignupStep(1); }}>
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="login" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">
                  Login
                </TabsTrigger>
                <TabsTrigger value="signup" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">
                  Sign Up
                </TabsTrigger>
              </TabsList>

              {/* Login Tab */}
              <TabsContent value="login" className="space-y-4">
                {loginStep === 1 ? (
                  <Formik initialValues={{ mobile: "" }} validationSchema={loginStep1Schema} onSubmit={handleSendLoginOtp}>
                    {({ errors, touched }) => (
                      <Form className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="login-mobile">Mobile Number</Label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                            <Field 
                              as={Input} 
                              id="login-mobile" 
                              name="mobile" 
                              type="tel" 
                              placeholder="10-digit mobile number" 
                              className="pl-10"
                              disabled={isLoading} 
                            />
                          </div>
                          {errors.mobile && touched.mobile && <p className="text-xs text-destructive">{errors.mobile}</p>}
                        </div>
                        <Button type="submit" className="w-full gradient-primary hover:opacity-90" disabled={isLoading}>
                          Send OTP
                        </Button>
                      </Form>
                    )}
                  </Formik>
                ) : (
                  <Formik initialValues={{ otp: "" }} validationSchema={otpSchema} onSubmit={handleVerifyLoginOtp}>
                    {({ errors, touched }) => (
                      <Form className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="login-otp">Enter OTP</Label>
                          <div className="relative">
                            <KeyRound className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                            <Field 
                              as={Input} 
                              id="login-otp" 
                              name="otp" 
                              type="text" 
                              placeholder="6-digit OTP" 
                              className="pl-10"
                              maxLength={6}
                              disabled={isLoading} 
                            />
                          </div>
                          {errors.otp && touched.otp && <p className="text-xs text-destructive">{errors.otp}</p>}
                          <p className="text-xs text-muted-foreground">OTP sent to {loginMobile}</p>
                        </div>
                        <Button type="submit" className="w-full gradient-primary hover:opacity-90" disabled={isLoading}>
                          {isLoading ? "Verifying..." : "Verify & Login"}
                        </Button>
                        <Button 
                          type="button" 
                          variant="ghost" 
                          className="w-full" 
                          onClick={() => setLoginStep(1)}
                        >
                          ← Back
                        </Button>
                      </Form>
                    )}
                  </Formik>
                )}
              </TabsContent>

              {/* Signup Tab */}
              <TabsContent value="signup" className="space-y-4">
                {signupStep === 1 ? (
                  <Formik initialValues={{ name: "", mobile: "" }} validationSchema={signupStep1Schema} onSubmit={handleSendSignupOtp}>
                    {({ errors, touched }) => (
                      <Form className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="signup-name">Full Name</Label>
                          <Field as={Input} id="signup-name" name="name" placeholder="John Doe" disabled={isLoading} />
                          {errors.name && touched.name && <p className="text-xs text-destructive">{errors.name}</p>}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="signup-mobile">Mobile Number</Label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                            <Field 
                              as={Input} 
                              id="signup-mobile" 
                              name="mobile" 
                              type="tel" 
                              placeholder="10-digit mobile number" 
                              className="pl-10"
                              disabled={isLoading} 
                            />
                          </div>
                          {errors.mobile && touched.mobile && <p className="text-xs text-destructive">{errors.mobile}</p>}
                        </div>
                        <Button type="submit" className="w-full gradient-primary hover:opacity-90" disabled={isLoading}>
                          Send OTP
                        </Button>
                      </Form>
                    )}
                  </Formik>
                ) : (
                  <Formik initialValues={{ otp: "" }} validationSchema={otpSchema} onSubmit={handleVerifySignupOtp}>
                    {({ errors, touched }) => (
                      <Form className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="signup-otp">Enter OTP</Label>
                          <div className="relative">
                            <KeyRound className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                            <Field 
                              as={Input} 
                              id="signup-otp" 
                              name="otp" 
                              type="text" 
                              placeholder="6-digit OTP" 
                              className="pl-10"
                              maxLength={6}
                              disabled={isLoading} 
                            />
                          </div>
                          {errors.otp && touched.otp && <p className="text-xs text-destructive">{errors.otp}</p>}
                          <p className="text-xs text-muted-foreground">OTP sent to {signupData.mobile}</p>
                        </div>
                        <Button type="submit" className="w-full gradient-primary hover:opacity-90" disabled={isLoading}>
                          {isLoading ? "Creating account..." : "Verify & Create Account"}
                        </Button>
                        <Button 
                          type="button" 
                          variant="ghost" 
                          className="w-full" 
                          onClick={() => setSignupStep(1)}
                        >
                          ← Back
                        </Button>
                      </Form>
                    )}
                  </Formik>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <div className="text-center mt-6">
          <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-smooth">
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Auth;
