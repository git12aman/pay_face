"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Scan,
  Shield,
  Zap,
  CheckCircle,
  User,
  CreditCard,
  Clock,
  ArrowLeft,
  Settings,
  History,
  UserPlus,
  Store,
  Smartphone,
  MapPin,
  Star,
  ChevronRight,
  Home,
  Plus,
  Minus,
} from "lucide-react"

type AppScreen = "home" | "register" | "payment" | "merchant" | "history" | "settings"
type PaymentStep = "amount" | "welcome" | "scanning" | "processing" | "success"

export default function FacePayDemo() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>("home")
  const [currentStep, setCurrentStep] = useState<PaymentStep>("amount")
  const [isScanning, setIsScanning] = useState(false)
  const [paymentAmount, setPaymentAmount] = useState<number>(127.5)
  const [customAmount, setCustomAmount] = useState<string>("")
  const [scanningTime, setScanningTime] = useState<number>(0)
  const [processingTime, setProcessingTime] = useState<number>(0)
  const [isTimerActive, setIsTimerActive] = useState(false)

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null

    if (isTimerActive) {
      interval = setInterval(() => {
        if (currentStep === "scanning") {
          setScanningTime((prev) => prev + 0.1)
        } else if (currentStep === "processing") {
          setProcessingTime((prev) => prev + 0.1)
        }
      }, 100)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isTimerActive, currentStep])

  const handleStartPayment = () => {
    setCurrentStep("scanning")
    setIsScanning(true)
    setIsTimerActive(true)
    setScanningTime(0)
    setProcessingTime(0)

    // Simulate face scanning process with realistic timing
    setTimeout(() => {
      setCurrentStep("processing")
      setIsScanning(false)
      setScanningTime(2.8) // Final scanning time
    }, 2800)

    // Simulate payment processing
    setTimeout(() => {
      setCurrentStep("success")
      setIsTimerActive(false)
      setProcessingTime(1.5) // Final processing time
    }, 4300)
  }

  const handleReset = () => {
    setCurrentStep("amount")
    setIsScanning(false)
    setIsTimerActive(false)
    setScanningTime(0)
    setProcessingTime(0)
  }

  const handleBackToHome = () => {
    setCurrentScreen("home")
    handleReset()
  }

  const handleQuickAmount = (amount: number) => {
    setPaymentAmount(amount)
    setCustomAmount("")
  }

  const handleCustomAmountChange = (value: string) => {
    setCustomAmount(value)
    const numValue = Number.parseFloat(value)
    if (!isNaN(numValue) && numValue > 0) {
      setPaymentAmount(numValue)
    }
  }

  if (currentScreen === "home") {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b bg-card/50 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <Scan className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-foreground">Face Pay</h1>
                  <p className="text-sm text-muted-foreground">Dubai's Biometric Payment System</p>
                </div>
              </div>
              <Badge variant="secondary" className="bg-accent text-accent-foreground">
                Demo Mode
              </Badge>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          {/* Welcome Section */}
          <div className="text-center space-y-4 mb-8">
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <Scan className="w-12 h-12 text-primary" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Welcome to Face Pay</h2>
              <p className="text-muted-foreground text-balance max-w-md mx-auto">
                Experience Dubai's revolutionary contactless payment system using secure facial recognition technology
              </p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-primary mb-1">2.5M+</div>
                <div className="text-sm text-muted-foreground">Active Users</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-accent mb-1">15K+</div>
                <div className="text-sm text-muted-foreground">Merchants</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-primary mb-1">99.9%</div>
                <div className="text-sm text-muted-foreground">Accuracy</div>
              </CardContent>
            </Card>
          </div>

          {/* Main Features */}
          <div className="space-y-4 mb-8">
            <h3 className="text-xl font-semibold text-foreground mb-4">Features</h3>

            <Card
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => setCurrentScreen("payment")}
            >
              <CardContent className="flex items-center justify-between p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <CreditCard className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Make Payment</h4>
                    <p className="text-sm text-muted-foreground">Pay instantly with facial recognition</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </CardContent>
            </Card>

            <Card
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => setCurrentScreen("register")}
            >
              <CardContent className="flex items-center justify-between p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <UserPlus className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Register Face</h4>
                    <p className="text-sm text-muted-foreground">Set up your biometric profile</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </CardContent>
            </Card>

            <Card
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => setCurrentScreen("merchant")}
            >
              <CardContent className="flex items-center justify-between p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Store className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Find Merchants</h4>
                    <p className="text-sm text-muted-foreground">Discover Face Pay enabled stores</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </CardContent>
            </Card>

            <Card
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => setCurrentScreen("history")}
            >
              <CardContent className="flex items-center justify-between p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <History className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Transaction History</h4>
                    <p className="text-sm text-muted-foreground">View your payment records</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </CardContent>
            </Card>

            <Card
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => setCurrentScreen("settings")}
            >
              <CardContent className="flex items-center justify-between p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Settings className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Settings</h4>
                    <p className="text-sm text-muted-foreground">Manage your Face Pay account</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </CardContent>
            </Card>
          </div>

          {/* Benefits Section */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="space-y-2">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto">
                <Shield className="w-6 h-6 text-accent" />
              </div>
              <p className="text-sm font-medium">Bank-Level Security</p>
              <p className="text-xs text-muted-foreground">Advanced encryption</p>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto">
                <Zap className="w-6 h-6 text-accent" />
              </div>
              <p className="text-sm font-medium">Lightning Fast</p>
              <p className="text-xs text-muted-foreground">2-second payments</p>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto">
                <Smartphone className="w-6 h-6 text-accent" />
              </div>
              <p className="text-sm font-medium">No Phone Needed</p>
              <p className="text-xs text-muted-foreground">Just your face</p>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t bg-card/50 backdrop-blur-sm mt-12">
          <div className="container mx-auto px-4 py-6">
            <div className="text-center space-y-2">
              <p className="text-sm text-muted-foreground">Powered by Dubai's Smart City Initiative</p>
              <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
                <span>Secure</span>
                <span>•</span>
                <span>Fast</span>
                <span>•</span>
                <span>Contactless</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    )
  }

  if (currentScreen === "register") {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b bg-card/50 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" onClick={handleBackToHome}>
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <div>
                <h1 className="text-xl font-bold text-foreground">Register Face</h1>
                <p className="text-sm text-muted-foreground">Set up your biometric profile</p>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <div className="max-w-md mx-auto space-y-6">
            <div className="text-center space-y-4">
              <div className="w-32 h-32 border-4 border-dashed border-primary/30 rounded-full flex items-center justify-center mx-auto">
                <User className="w-16 h-16 text-primary/50" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-2">Create Your Profile</h2>
                <p className="text-muted-foreground text-balance">
                  We'll capture your facial features to create a secure biometric profile
                </p>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Registration Steps</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-bold">
                    1
                  </div>
                  <span className="text-sm">Verify your Emirates ID</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center text-muted-foreground text-sm font-bold">
                    2
                  </div>
                  <span className="text-sm text-muted-foreground">Capture facial biometrics</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center text-muted-foreground text-sm font-bold">
                    3
                  </div>
                  <span className="text-sm text-muted-foreground">Link payment method</span>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-3">
              <Button className="w-full h-12 text-lg font-semibold" size="lg">
                <UserPlus className="w-5 h-5 mr-2" />
                Start Registration
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                By registering, you agree to Face Pay's Terms of Service and Privacy Policy
              </p>
            </div>
          </div>
        </main>
      </div>
    )
  }

  if (currentScreen === "merchant") {
    const merchants = [
      { name: "Carrefour", location: "Mall of the Emirates", rating: 4.8, category: "Supermarket" },
      { name: "ADNOC", location: "Sheikh Zayed Road", rating: 4.6, category: "Gas Station" },
      { name: "Emirates NBD", location: "DIFC", rating: 4.9, category: "Banking" },
      { name: "Dubai Metro", location: "All Stations", rating: 4.7, category: "Transport" },
      { name: "Starbucks", location: "Dubai Mall", rating: 4.5, category: "Coffee" },
    ]

    return (
      <div className="min-h-screen bg-background">
        <header className="border-b bg-card/50 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" onClick={handleBackToHome}>
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <div>
                <h1 className="text-xl font-bold text-foreground">Face Pay Merchants</h1>
                <p className="text-sm text-muted-foreground">15,000+ locations across Dubai</p>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <div className="space-y-4">
            {merchants.map((merchant, index) => (
              <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="flex items-center justify-between p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Store className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{merchant.name}</h4>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="w-3 h-3" />
                        <span>{merchant.location}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-xs font-medium">{merchant.rating}</span>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {merchant.category}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </div>
    )
  }

  if (currentScreen === "history") {
    const transactions = [
      {
        id: "FP-2024-001234",
        merchant: "Carrefour",
        amount: "AED 127.50",
        date: "Today, 2:30 PM",
        status: "Completed",
      },
      { id: "FP-2024-001233", merchant: "ADNOC", amount: "AED 85.00", date: "Yesterday, 8:15 AM", status: "Completed" },
      {
        id: "FP-2024-001232",
        merchant: "Starbucks",
        amount: "AED 24.50",
        date: "Dec 13, 4:45 PM",
        status: "Completed",
      },
      {
        id: "FP-2024-001231",
        merchant: "Dubai Metro",
        amount: "AED 7.50",
        date: "Dec 13, 9:20 AM",
        status: "Completed",
      },
    ]

    return (
      <div className="min-h-screen bg-background">
        <header className="border-b bg-card/50 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" onClick={handleBackToHome}>
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <div>
                <h1 className="text-xl font-bold text-foreground">Transaction History</h1>
                <p className="text-sm text-muted-foreground">Your Face Pay payments</p>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <div className="space-y-4">
            {transactions.map((transaction, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{transaction.merchant}</h4>
                        <p className="text-sm text-muted-foreground">{transaction.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-foreground">{transaction.amount}</div>
                      <Badge variant="secondary" className="text-xs">
                        {transaction.status}
                      </Badge>
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground font-mono">{transaction.id}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </div>
    )
  }

  if (currentScreen === "settings") {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b bg-card/50 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" onClick={handleBackToHome}>
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <div>
                <h1 className="text-xl font-bold text-foreground">Settings</h1>
                <p className="text-sm text-muted-foreground">Manage your Face Pay account</p>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Account Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Name</span>
                  <span className="font-medium">Ahmed Al Mansouri</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Emirates ID</span>
                  <span className="font-medium">784-****-*******-1</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <Badge className="bg-accent text-accent-foreground">Verified</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Security Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Face Recognition</div>
                    <div className="text-sm text-muted-foreground">Biometric authentication</div>
                  </div>
                  <Badge className="bg-accent text-accent-foreground">Active</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Transaction Limits</div>
                    <div className="text-sm text-muted-foreground">Daily spending limit</div>
                  </div>
                  <span className="font-medium">AED 5,000</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Payment Methods</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <div className="font-medium">Emirates NBD</div>
                      <div className="text-sm text-muted-foreground">•••• •••• •••• 4532</div>
                    </div>
                  </div>
                  <Badge variant="secondary">Primary</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    )
  }

  if (currentScreen === "payment") {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b bg-card/50 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="sm" onClick={handleBackToHome}>
                  <ArrowLeft className="w-4 h-4" />
                </Button>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                    <Scan className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-foreground">Face Pay</h1>
                    <p className="text-sm text-muted-foreground">Secure Payment</p>
                  </div>
                </div>
              </div>
              <Badge variant="secondary" className="bg-accent text-accent-foreground">
                Demo Mode
              </Badge>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          {currentStep === "amount" && (
            <div className="max-w-md mx-auto space-y-6">
              <div className="text-center space-y-4">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <CreditCard className="w-10 h-10 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">Select Amount</h2>
                  <p className="text-muted-foreground text-balance">Choose or enter the amount you want to pay</p>
                </div>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Payment Amount</CardTitle>
                  <CardDescription>Carrefour Mall of the Emirates</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Current Amount Display */}
                  <div className="text-center">
                    <div className="text-4xl font-bold text-foreground mb-2">AED {paymentAmount.toFixed(2)}</div>
                  </div>

                  {/* Quick Amount Buttons */}
                  <div>
                    <Label className="text-sm font-medium mb-3 block">Quick Select</Label>
                    <div className="grid grid-cols-3 gap-3">
                      {[25, 50, 100, 150, 200, 500].map((amount) => (
                        <Button
                          key={amount}
                          variant={paymentAmount === amount ? "default" : "outline"}
                          size="sm"
                          onClick={() => handleQuickAmount(amount)}
                          className="h-12"
                        >
                          AED {amount}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Custom Amount Input */}
                  <div>
                    <Label htmlFor="custom-amount" className="text-sm font-medium mb-2 block">
                      Custom Amount
                    </Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                        AED
                      </span>
                      <Input
                        id="custom-amount"
                        type="number"
                        placeholder="0.00"
                        value={customAmount}
                        onChange={(e) => handleCustomAmountChange(e.target.value)}
                        className="pl-12 h-12 text-lg"
                        min="0"
                        step="0.01"
                      />
                    </div>
                  </div>

                  {/* Amount Adjustment */}
                  <div className="flex items-center justify-center gap-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setPaymentAmount(Math.max(0.01, paymentAmount - 10))}
                      className="w-12 h-12 p-0"
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <span className="text-sm text-muted-foreground min-w-[80px] text-center">Adjust ±10</span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setPaymentAmount(paymentAmount + 10)}
                      className="w-12 h-12 p-0"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Button
                onClick={() => setCurrentStep("welcome")}
                className="w-full h-12 text-lg font-semibold"
                size="lg"
                disabled={paymentAmount <= 0}
              >
                Continue to Payment
              </Button>
            </div>
          )}

          {currentStep === "welcome" && (
            <div className="max-w-md mx-auto space-y-6">
              <div className="text-center space-y-4">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Scan className="w-10 h-10 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">Ready to Pay</h2>
                  <p className="text-muted-foreground text-balance">
                    Complete your purchase with secure facial recognition
                  </p>
                </div>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Payment Details</CardTitle>
                  <CardDescription>Carrefour Mall of the Emirates</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Total Amount</span>
                    <span className="text-2xl font-bold text-foreground">AED {paymentAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>Transaction expires in 2:45</span>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => setCurrentStep("amount")} className="w-full">
                    Change Amount
                  </Button>
                </CardContent>
              </Card>

              <Button onClick={handleStartPayment} className="w-full h-12 text-lg font-semibold" size="lg">
                <Scan className="w-5 h-5 mr-2" />
                Start Face Pay
              </Button>
            </div>
          )}

          {currentStep === "scanning" && (
            <div className="max-w-md mx-auto space-y-6">
              <div className="text-center space-y-4">
                <div className="relative">
                  <div className="w-32 h-32 border-4 border-primary rounded-full flex items-center justify-center mx-auto relative overflow-hidden">
                    <div
                      className={`absolute inset-0 border-4 border-transparent border-t-accent rounded-full ${isScanning ? "animate-spin" : ""}`}
                    ></div>
                    <User className="w-16 h-16 text-primary" />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-40 h-40 border-2 border-accent/30 rounded-full animate-pulse"></div>
                  </div>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">Looking for your face...</h2>
                  <p className="text-muted-foreground">Please look directly at the camera and stay still</p>
                </div>
              </div>

              <Card>
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
                    <span className="text-sm text-muted-foreground">Scanning facial features...</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Scan Time:</span>
                    <span className="text-sm font-mono text-foreground">{scanningTime.toFixed(1)}s</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-100"
                      style={{ width: `${Math.min((scanningTime / 2.8) * 100, 100)}%` }}
                    ></div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {currentStep === "processing" && (
            <div className="max-w-md mx-auto space-y-6">
              <div className="text-center space-y-4">
                <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-10 h-10 text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">Identity Verified</h2>
                  <p className="text-muted-foreground">Processing your payment securely...</p>
                </div>
              </div>

              <Card>
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Merchant</span>
                    <span className="font-medium">Carrefour</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Amount</span>
                    <span className="font-bold text-lg">AED {paymentAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Payment Method</span>
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4" />
                      <span className="font-medium">•••• 4532</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Processing Time:</span>
                    <span className="text-sm font-mono text-foreground">{processingTime.toFixed(1)}s</span>
                  </div>
                  <div className="pt-2">
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-accent h-2 rounded-full animate-pulse transition-all duration-100"
                        style={{ width: `${Math.min((processingTime / 1.5) * 100, 100)}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">Processing payment...</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {currentStep === "success" && (
            <div className="max-w-md mx-auto space-y-6">
              <div className="text-center space-y-4">
                <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-10 h-10 text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">Payment Successful!</h2>
                  <p className="text-muted-foreground">Your Face Pay transaction has been completed</p>
                </div>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-center">Transaction Receipt</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Transaction ID</span>
                    <span className="font-mono text-sm">FP-2024-001234</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Merchant</span>
                    <span className="font-medium">Carrefour Mall of Emirates</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Date & Time</span>
                    <span className="font-medium">{new Date().toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Total Time</span>
                    <span className="font-medium">{(scanningTime + processingTime).toFixed(1)}s</span>
                  </div>
                  <div className="text-xs text-muted-foreground space-y-1">
                    <div className="flex justify-between">
                      <span>Face Scan:</span>
                      <span>{scanningTime.toFixed(1)}s</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Processing:</span>
                      <span>{processingTime.toFixed(1)}s</span>
                    </div>
                  </div>
                  <div className="border-t pt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold">Total Paid</span>
                      <span className="text-2xl font-bold text-accent">AED {paymentAmount.toFixed(2)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-3">
                <Button onClick={handleReset} className="w-full" size="lg">
                  Make Another Payment
                </Button>
                <Button variant="outline" className="w-full bg-transparent" size="lg" onClick={handleBackToHome}>
                  <Home className="w-4 h-4 mr-2" />
                  Back to Home
                </Button>
              </div>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="border-t bg-card/50 backdrop-blur-sm mt-12">
          <div className="container mx-auto px-4 py-6">
            <div className="text-center space-y-2">
              <p className="text-sm text-muted-foreground">Powered by Dubai's Smart City Initiative</p>
              <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
                <span>Secure</span>
                <span>•</span>
                <span>Fast</span>
                <span>•</span>
                <span>Contactless</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    )
  }

  return null
}
