'use client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp'
import { Button } from '@/components/ui/button'
import { useState, useTransition } from 'react'
import { authClient } from '@/lib/auth-client'
import { useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'sonner'
import { REGEXP_ONLY_DIGITS } from 'input-otp'
import { Loader } from 'lucide-react'


const VerifyRequest = () => {
    const router = useRouter();
    const [otp, setOtp] = useState<string>('');
    const [emailPending, startTransition] = useTransition();
    const params = useSearchParams();
    const email = params.get('email') as string;
    const isOtpCompleted: boolean = otp.length === 6;

    const verifyOtp = () => {
        startTransition(async () => {
            await authClient.signIn.emailOtp({
                email: email,
                otp: otp!,
                fetchOptions: {
                    onSuccess: () => {
                        toast.success("Email verified");
                        router.push('/')
                    },
                    onError: () => {
                        toast.error("Error verifying Email/OTP")
                    }
                }
            })
        })
    }
    return (
        <>
            <Card className='w-full mx-auto'>
                <CardHeader className="text-center">
                    <CardTitle className="text-xl">Please check your email</CardTitle>
                    <CardDescription>We have sent a verification email code to your email addres. Please Open the email and paste the the code below.</CardDescription>
                </CardHeader>
                <CardContent className='space-y-6'>
                    <div className='flex flex-col justify-center items-center space-y-2'>
                        <InputOTP
                            maxLength={6}
                            pattern={REGEXP_ONLY_DIGITS}
                            className='gap-2'
                            value={otp}
                            onChange={(value) => setOtp(value)}>
                            <InputOTPGroup>
                                <InputOTPSlot index={0} />
                                <InputOTPSlot index={1} />
                                <InputOTPSlot index={2} />
                            </InputOTPGroup>
                            <InputOTPGroup>
                                <InputOTPSlot index={3} />
                                <InputOTPSlot index={4} />
                                <InputOTPSlot index={5} />
                            </InputOTPGroup>
                        </InputOTP>
                        <p className='text-sm text-muted-foreground'>Enter the digit code sent to your email</p>
                    </div>
                    <div>
                        <Button onClick={verifyOtp} disabled={emailPending || !isOtpCompleted} className='w-full'>
                            {emailPending ? (
                                <>
                                    <Loader className='size-4 animate-spin' />
                                    <span>Loading...</span>
                                </>
                            ) : (
                                <>
                                    <span>Verify Account</span>
                                </>
                            )
                            }
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </>
    )
}

export default VerifyRequest