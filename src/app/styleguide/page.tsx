"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"

import { AlertCircle, CheckCircle2, Info, AlertTriangle } from "lucide-react"

export default function StyleguidePage() {

  const colorTokens = [
    { name: "Background", var: "--background", description: "Main page background" },
    { name: "Foreground", var: "--foreground", description: "Primary text color" },
    { name: "Card", var: "--card", description: "Card background" },
    { name: "Card Foreground", var: "--card-foreground", description: "Card text color" },
    { name: "Primary", var: "--primary", description: "Brand color - bright green" },
    { name: "Primary Foreground", var: "--primary-foreground", description: "Text on primary" },
    { name: "Secondary", var: "--secondary", description: "Secondary background" },
    { name: "Secondary Foreground", var: "--secondary-foreground", description: "Secondary text" },
    { name: "Muted", var: "--muted", description: "Muted background" },
    { name: "Muted Foreground", var: "--muted-foreground", description: "Muted text" },
    { name: "Accent", var: "--accent", description: "Accent color" },
    { name: "Accent Foreground", var: "--accent-foreground", description: "Text on accent" },
    { name: "Destructive", var: "--destructive", description: "Error/danger color" },
    { name: "Destructive Foreground", var: "--destructive-foreground", description: "Text on destructive" },
    { name: "Border", var: "--border", description: "Border color" },
    { name: "Input", var: "--input", description: "Input border color" },
    { name: "Ring", var: "--ring", description: "Focus ring color" },
  ]

  const semanticColors = [
    { name: "Success", var: "--success", fg: "--success-foreground", icon: CheckCircle2 },
    { name: "Warning", var: "--warning", fg: "--warning-foreground", icon: AlertTriangle },
    { name: "Info", var: "--info", fg: "--info-foreground", icon: Info },
    { name: "Destructive", var: "--destructive", fg: "--destructive-foreground", icon: AlertCircle },
  ]

  const chartColors = [
    { name: "Chart 1", var: "--chart-1" },
    { name: "Chart 2", var: "--chart-2" },
    { name: "Chart 3", var: "--chart-3" },
    { name: "Chart 4", var: "--chart-4" },
    { name: "Chart 5", var: "--chart-5" },
  ]

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">Design Tokens</h1>
          <p className="text-muted-foreground">
            Complete design system foundation - colors, typography, spacing, and components
          </p>
        </div>

      </div>

      <div className="space-y-12">
        {/* Color Palette */}
        <section>
          <h2 className="text-2xl font-bold mb-4 text-primary">Color Palette</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {colorTokens.map((token) => (
              <Card key={token.var}>
                <CardHeader className="pb-3">
                  <div
                    className="w-full h-16 rounded-md mb-3 border border-border"
                    style={{ backgroundColor: `hsl(var(${token.var}))` }}
                  />
                  <CardTitle className="text-sm">{token.name}</CardTitle>
                  <CardDescription className="text-xs font-mono">{token.var}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground">{token.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Semantic Colors */}
        <section>
          <h2 className="text-2xl font-bold mb-4 text-primary">Semantic Colors</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {semanticColors.map((color) => {
              const Icon = color.icon
              return (
                <Card key={color.var}>
                  <CardHeader>
                    <div
                      className="w-full h-20 rounded-md mb-3 border border-border flex items-center justify-center"
                      style={{ backgroundColor: `hsl(var(${color.var}))` }}
                    >
                      <Icon
                        className="h-8 w-8"
                        style={{ color: `hsl(var(${color.fg}))` }}
                      />
                    </div>
                    <CardTitle className="text-sm">{color.name}</CardTitle>
                    <CardDescription className="text-xs font-mono">{color.var}</CardDescription>
                  </CardHeader>
                </Card>
              )
            })}
          </div>
        </section>

        {/* Chart Colors */}
        <section>
          <h2 className="text-2xl font-bold mb-4 text-primary">Chart Colors</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {chartColors.map((color) => (
              <Card key={color.var}>
                <CardHeader>
                  <div
                    className="w-full h-24 rounded-md mb-3 border border-border"
                    style={{ backgroundColor: `hsl(var(${color.var}))` }}
                  />
                  <CardTitle className="text-sm">{color.name}</CardTitle>
                  <CardDescription className="text-xs font-mono">{color.var}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        {/* Typography */}
        <section>
          <h2 className="text-2xl font-bold mb-4 text-primary">Typography</h2>
          <Card>
            <CardHeader>
              <CardTitle>Font Family</CardTitle>
              <CardDescription>Geist Mono - Monospace font for developer aesthetic</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h1 className="text-4xl font-bold mb-2">Heading 1 - 4xl Bold</h1>
                <p className="text-xs text-muted-foreground font-mono">text-4xl font-bold</p>
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-2">Heading 2 - 3xl Bold</h2>
                <p className="text-xs text-muted-foreground font-mono">text-3xl font-bold</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Heading 3 - 2xl Bold</h3>
                <p className="text-xs text-muted-foreground font-mono">text-2xl font-bold</p>
              </div>
              <div>
                <h4 className="text-xl font-semibold mb-2">Heading 4 - xl Semibold</h4>
                <p className="text-xs text-muted-foreground font-mono">text-xl font-semibold</p>
              </div>
              <div>
                <p className="text-base mb-2">Body Text - Base Regular</p>
                <p className="text-xs text-muted-foreground font-mono">text-base</p>
              </div>
              <div>
                <p className="text-sm mb-2">Small Text - sm Regular</p>
                <p className="text-xs text-muted-foreground font-mono">text-sm</p>
              </div>
              <div>
                <p className="text-xs mb-2">Extra Small - xs Regular</p>
                <p className="text-xs text-muted-foreground font-mono">text-xs</p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Border Radius */}
        <section>
          <h2 className="text-2xl font-bold mb-4 text-primary">Border Radius</h2>
          <Card>
            <CardHeader>
              <CardTitle>Radius Scale</CardTitle>
              <CardDescription>Sharp/minimal design with 4px base radius</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <div className="w-full h-20 bg-primary rounded-sm" />
                  <p className="text-sm font-mono">rounded-sm (2px)</p>
                </div>
                <div className="space-y-2">
                  <div className="w-full h-20 bg-primary rounded-md" />
                  <p className="text-sm font-mono">rounded-md (4px)</p>
                </div>
                <div className="space-y-2">
                  <div className="w-full h-20 bg-primary rounded-lg" />
                  <p className="text-sm font-mono">rounded-lg (6px)</p>
                </div>
                <div className="space-y-2">
                  <div className="w-full h-20 bg-primary rounded-xl" />
                  <p className="text-sm font-mono">rounded-xl (8px)</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Components */}
        <section>
          <h2 className="text-2xl font-bold mb-4 text-primary">Components</h2>
          
          {/* Buttons */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Buttons</CardTitle>
              <CardDescription>Various button styles and states</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-3">
                <Button>Default Button</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="link">Link</Button>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button size="sm">Small</Button>
                <Button size="default">Default</Button>
                <Button size="lg">Large</Button>
                <Button size="icon">
                  <CheckCircle2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Badges */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Badges</CardTitle>
              <CardDescription>Badge variants for status and labels</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                <Badge>Default</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="outline">Outline</Badge>
                <Badge variant="destructive">Destructive</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Alerts */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Alerts</CardTitle>
              <CardDescription>Alert components for notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <Info className="h-4 w-4" />
                <AlertTitle>Info</AlertTitle>
                <AlertDescription>
                  This is an informational alert message.
                </AlertDescription>
              </Alert>
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>
                  This is a destructive/error alert message.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          {/* Radio Group */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Radio Group</CardTitle>
              <CardDescription>Radio button selections</CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup defaultValue="option-1">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="option-1" id="option-1" />
                  <Label htmlFor="option-1">Option 1</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="option-2" id="option-2" />
                  <Label htmlFor="option-2">Option 2</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="option-3" id="option-3" />
                  <Label htmlFor="option-3">Option 3</Label>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Cards */}
          <Card>
            <CardHeader>
              <CardTitle>Cards</CardTitle>
              <CardDescription>Card component examples</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Card Title</CardTitle>
                    <CardDescription>Card description goes here</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm">This is the card content area.</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Another Card</CardTitle>
                    <CardDescription>With different content</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm">Cards can contain any content.</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Third Card</CardTitle>
                    <CardDescription>Showing grid layout</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm">Responsive grid of cards.</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}
