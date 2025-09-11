"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { trpc } from "@/utils/trpc";
import { useMutation } from "@tanstack/react-query";
import { GlobeIcon, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

type MonitorType = "http" | "ping" | "port";

export const MonitorRegisterForm = () => {
  const router = useRouter();
  const [name, setName] = useState("");
  const [monitorType, setMonitorType] = useState<MonitorType>("http");
  const [intervalSeconds, setIntervalSeconds] = useState(300);
  const [alertThreshold, setAlertThreshold] = useState(5);

  // HTTP specific fields
  const [url, setUrl] = useState("");
  const [ignoreTlsError, setIgnoreTlsError] = useState(false);
  const [jsonPath, setJsonPath] = useState("");
  const [expectedValue, setExpectedValue] = useState("");
  const [matchMethod, setMatchMethod] = useState("");

  // Ping specific fields
  const [hostname, setHostname] = useState("");
  const [packetCount, setPacketCount] = useState(4);
  const [timeoutSeconds, setTimeoutSeconds] = useState(5);
  const [responseTimeThresholdMs, setResponseTimeThresholdMs] = useState(1000);
  const [packetLossThresholdPercent, setPacketLossThresholdPercent] =
    useState(25);

  // Port specific fields
  const [host, setHost] = useState("");
  const [port, setPort] = useState(80);

  const createMutation = useMutation(
    trpc.monitor.create.mutationOptions({
      onSuccess: () => {
        toast.success("Monitor created successfully!");
        router.push("/monitors");
      },
      onError: (error) => {
        toast.error(error.message || "Failed to create monitor");
      },
    })
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Monitor name is required");
      return;
    }

    let monitorData: any = {
      name: name.trim(),
      monitorType,
      intervalSecond: intervalSeconds,
      alertThreshold,
    };

    switch (monitorType) {
      case "http":
        if (!url.trim()) {
          toast.error("URL is required for HTTP monitor");
          return;
        }
        monitorData = {
          ...monitorData,
          url: url.trim(),
          ignoreTlsError,
          jsonPath: jsonPath.trim() || undefined,
          expectedValue: expectedValue.trim() || undefined,
          matchMethod: matchMethod.trim() || undefined,
        };
        break;
      case "ping":
        if (!hostname.trim()) {
          toast.error("Hostname is required for Ping monitor");
          return;
        }
        monitorData = {
          ...monitorData,
          hostname: hostname.trim(),
          packetCount,
          timeoutSeconds,
          responseTimeThresholdMs,
          packetLossThresholdPercent,
        };
        break;
      case "port":
        if (!host.trim()) {
          toast.error("Host is required for Port monitor");
          return;
        }
        if (port < 1 || port > 65535) {
          toast.error("Port must be between 1 and 65535");
          return;
        }
        monitorData = {
          ...monitorData,
          host: host.trim(),
          port,
        };
        break;
    }

    createMutation.mutate(monitorData);
  };
  const renderMonitorSpecificFields = () => {
    switch (monitorType) {
      case "http":
        return (
          <div className="flex flex-col gap-y-4">
            <div className="flex flex-1 flex-col gap-y-2">
              <Label htmlFor="url-to-monitor" className="text-md">
                URL to monitor *
              </Label>
              <Input
                id="url-to-monitor"
                placeholder="https://api.example.com"
                className="bg-input border-border font-mono"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
              />
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="ignore-tls"
                checked={ignoreTlsError}
                onCheckedChange={(checked) =>
                  setIgnoreTlsError(checked as boolean)
                }
              />
              <Label htmlFor="ignore-tls" className="text-sm">
                Ignore TLS/SSL errors
              </Label>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-y-2">
                <Label htmlFor="json-path" className="text-md">
                  JSON Path (optional)
                </Label>
                <Input
                  id="json-path"
                  placeholder="$.status"
                  className="bg-input border-border font-mono"
                  value={jsonPath}
                  onChange={(e) => setJsonPath(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-y-2">
                <Label htmlFor="expected-value" className="text-md">
                  Expected Value (optional)
                </Label>
                <Input
                  id="expected-value"
                  placeholder="ok"
                  className="bg-input border-border"
                  value={expectedValue}
                  onChange={(e) => setExpectedValue(e.target.value)}
                />
              </div>
            </div>
          </div>
        );
      case "ping":
        return (
          <div className="flex flex-col gap-y-4">
            <div className="flex flex-1 flex-col gap-y-2">
              <Label htmlFor="hostname" className="text-md">
                Hostname or IP Address *
              </Label>
              <Input
                id="hostname"
                placeholder="google.com or 8.8.8.8"
                className="bg-input border-border font-mono"
                value={hostname}
                onChange={(e) => setHostname(e.target.value)}
                required
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-y-2">
                <Label htmlFor="packet-count" className="text-md">
                  Packet Count
                </Label>
                <Input
                  id="packet-count"
                  type="number"
                  min="1"
                  max="10"
                  className="bg-input border-border"
                  value={packetCount}
                  onChange={(e) => setPacketCount(Number(e.target.value))}
                />
              </div>
              <div className="flex flex-col gap-y-2">
                <Label htmlFor="timeout" className="text-md">
                  Timeout (seconds)
                </Label>
                <Input
                  id="timeout"
                  type="number"
                  min="1"
                  max="30"
                  className="bg-input border-border"
                  value={timeoutSeconds}
                  onChange={(e) => setTimeoutSeconds(Number(e.target.value))}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-y-2">
                <Label htmlFor="response-time-threshold" className="text-md">
                  Response Time Threshold (ms)
                </Label>
                <Input
                  id="response-time-threshold"
                  type="number"
                  min="1"
                  className="bg-input border-border"
                  value={responseTimeThresholdMs}
                  onChange={(e) =>
                    setResponseTimeThresholdMs(Number(e.target.value))
                  }
                />
              </div>
              <div className="flex flex-col gap-y-2">
                <Label htmlFor="packet-loss-threshold" className="text-md">
                  Packet Loss Threshold (%)
                </Label>
                <Input
                  id="packet-loss-threshold"
                  type="number"
                  min="0"
                  max="100"
                  className="bg-input border-border"
                  value={packetLossThresholdPercent}
                  onChange={(e) =>
                    setPacketLossThresholdPercent(Number(e.target.value))
                  }
                />
              </div>
            </div>
          </div>
        );
      case "port":
        return (
          <div className="flex flex-col gap-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-y-2">
                <Label htmlFor="host" className="text-md">
                  Host *
                </Label>
                <Input
                  id="host"
                  placeholder="example.com or 192.168.1.1"
                  className="bg-input border-border font-mono"
                  value={host}
                  onChange={(e) => setHost(e.target.value)}
                  required
                />
              </div>
              <div className="flex flex-col gap-y-2">
                <Label htmlFor="port" className="text-md">
                  Port *
                </Label>
                <Input
                  id="port"
                  type="number"
                  min="1"
                  max="65535"
                  placeholder="80"
                  className="bg-input border-border"
                  value={port}
                  onChange={(e) => setPort(Number(e.target.value))}
                  required
                />
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full flex flex-col border border-[#282828] rounded-xl p-6 gap-y-6"
    >
      <div className="flex flex-col gap-y-1">
        <div className="flex items-center gap-x-2">
          <GlobeIcon className="h-5 w-5 flex-shrink-0" />
          <span className="text-lg font-medium">What to monitor?</span>
        </div>
        <p className="text-[#A1A1A1] text-sm">
          Configure the target and method you want to monitor.
        </p>
      </div>

      <div className="flex flex-col gap-y-4">
        {/* Basic Monitor Configuration */}
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex flex-1 flex-col gap-y-2">
            <Label htmlFor="monitor-name" className="text-md">
              Name *
            </Label>
            <Input
              id="monitor-name"
              placeholder="My Website Monitor"
              className="bg-input border-border"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-1 flex-col gap-y-2">
            <Label htmlFor="monitor-type" className="text-md">
              Type *
            </Label>
            <Select
              value={monitorType}
              onValueChange={(value: MonitorType) => setMonitorType(value)}
            >
              <SelectTrigger className="bg-input border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="http">HTTP/HTTPS</SelectItem>
                <SelectItem value="ping">Ping</SelectItem>
                <SelectItem value="port">Port</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Advanced Settings */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-y-2">
            <Label htmlFor="interval" className="text-md">
              Check Interval (seconds)
            </Label>
            <Select
              value={intervalSeconds.toString()}
              onValueChange={(value) => setIntervalSeconds(Number(value))}
            >
              <SelectTrigger className="bg-input border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">10 seconds</SelectItem>
                <SelectItem value="30">30 seconds</SelectItem>
                <SelectItem value="60">1 minute</SelectItem>
                <SelectItem value="300">5 minutes</SelectItem>
                <SelectItem value="600">10 minutes</SelectItem>
                <SelectItem value="1800">30 minutes</SelectItem>
                <SelectItem value="3600">1 hour</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-y-2">
            <Label htmlFor="alert-threshold" className="text-md">
              Alert Threshold (failures)
            </Label>
            <Input
              id="alert-threshold"
              type="number"
              min="1"
              max="10"
              className="bg-input border-border"
              value={alertThreshold}
              onChange={(e) => setAlertThreshold(Number(e.target.value))}
            />
          </div>
        </div>

        {/* Monitor Type Specific Fields */}
        {renderMonitorSpecificFields()}

        {/* Submit Button */}
        <div className="pt-4">
          <Button
            type="submit"
            disabled={createMutation.isPending}
            className="w-full md:w-auto"
          >
            {createMutation.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating Monitor...
              </>
            ) : (
              "Create Monitor"
            )}
          </Button>
        </div>
      </div>
    </form>
  );
};
