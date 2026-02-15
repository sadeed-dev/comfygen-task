import { useState } from "react";
import toast from "react-hot-toast";
import http from "../api/http";
import Card from "../components/Card";
import Container from "../components/Container";
import Input from "../components/Input";
import Button from "../components/Button";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1); 
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const nav = useNavigate();

  const sendOtp = async () => {
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      return toast.error("Enter valid 10 digit mobile number");
    }

    try {
      setLoading(true);

      const { data } = await http.post("/auth/send-otp", { mobile });

      if (data.demoOtp) {
        toast.success(
          `WhatsApp failed. Demo OTP: ${data.demoOtp}`,
          { duration: 4000 }
        );
      } else {
        toast.success(data.message || "OTP sent via WhatsApp");
      }

      setStep(2);
    } catch (e) {
      toast.error(e?.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    if (!/^\d{6}$/.test(otp)) {
      return toast.error("Enter valid 6 digit OTP");
    }

    try {
      setLoading(true);

      const { data } = await http.post("/auth/verify-otp", {
        mobile,
        otp,
      });

      login({ token: data.token, user: data.user });

      toast.success("Hurry Login Successful");
      nav("/tasks");
    } catch (e) {
      toast.error(e?.response?.data?.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="w-full max-w-md">
          <Card>
            <div className="p-8">
              <h1 className="text-3xl font-bold text-gray-800">
                Login with OTP
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Enter your mobile number to receive OTP via WhatsApp
              </p>

              <div className="mt-6 space-y-4">
                <Input
                  label="Mobile Number"
                  placeholder="Enter 10 digit mobile"
                  value={mobile}
                  disabled={step === 2}
                  onChange={(e) =>
                    setMobile(e.target.value.replace(/\D/g, ""))
                  }
                />

                {step === 2 && (
                  <>
                    <Input
                      label="OTP"
                      placeholder="Enter 6 digit OTP"
                      value={otp}
                      onChange={(e) =>
                        setOtp(e.target.value.replace(/\D/g, ""))
                      }
                    />

                    <div className="text-xs text-gray-400">
                      Didn’t receive OTP?
                      <button
                        type="button"
                        className="ml-1 text-blue-600 hover:underline"
                        onClick={sendOtp}
                        disabled={loading}
                      >
                        Resend
                      </button>
                    </div>
                  </>
                )}

                {step === 1 ? (
                  <Button
                    disabled={loading}
                    onClick={sendOtp}
                    className="w-full cursor-pointer"
                  >
                    {loading ? "Sending OTP..." : "Send OTP"}
                  </Button>
                ) : (
                  <div className="flex gap-2">
                    <Button
                      disabled={loading}
                      onClick={verifyOtp}
                      className="w-full cursor-pointer"
                    >
                      {loading ? "Verifying..." : "Verify OTP"}
                    </Button>

                    <Button
                      disabled={loading}
                      onClick={() => {
                        setStep(1);
                        setOtp("");
                      }}
                      className="w-full cursor-pointer bg-gray-200 text-gray-700 hover:bg-gray-300"
                    >
                      Change Number
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </Card>

          <p className="mt-4 text-center text-xs text-gray-400">
            OTP expires in 5 minutes.

                                <b className="text-center ">in case if otp not come so use 123456</b>

          </p>

        </div>
      </div>
    </Container>
  );
}
